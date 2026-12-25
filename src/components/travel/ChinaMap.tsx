'use client';

import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { ScatterChart, EffectScatterChart } from 'echarts/charts';
import { GeoComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import chinaGeo from '@/data/china-geo.json';
import type { CityMarker, ProvinceStats } from '@/types/travel';

echarts.use([ScatterChart, EffectScatterChart, GeoComponent, TooltipComponent, CanvasRenderer]);
echarts.registerMap('china', chinaGeo as unknown as Parameters<typeof echarts.registerMap>[1]);

export interface ChinaMapProps {
  markers: CityMarker[];
  provinces: ProvinceStats[];
  isDark: boolean;
  /** Called when a city dot is clicked. */
  onCityClick?: (marker: CityMarker) => void;
  /** Called when a province region is clicked. */
  onProvinceClick?: (province: string) => void;
}

interface MapPalette {
  unvisitedArea: string;
  visitedArea: (ratio: number) => string;
  border: string;
  label: string;
  cityLabel: string;
  dot: string;
  dotHighlight: string;
}

const LIGHT: MapPalette = {
  unvisitedArea: '#eae4da',
  visitedArea: (r) => {
    // atlas ramp: pale parchment for few photos, warm bronze for many
    const stops = ['#f0e9dc', '#e5d8c1', '#d6c3a4', '#c4ab84', '#aa8a60'];
    return stops[Math.min(stops.length - 1, Math.floor(r * stops.length))];
  },
  border: '#d6ccbd',
  label: '#8c8173',
  cityLabel: '#2f2922',
  dot: '#8a5b30',
  dotHighlight: '#6d4522',
};

const DARK: MapPalette = {
  unvisitedArea: '#0d0c0e',
  visitedArea: (r) => {
    const stops = ['#2a2118', '#3b2c1d', '#503c26', '#72552f', '#a17a45'];
    return stops[Math.min(stops.length - 1, Math.floor(r * stops.length))];
  },
  border: '#2b2721',
  label: '#6e665b',
  cityLabel: '#d8d2c6',
  dot: '#d8bf9d',
  dotHighlight: '#f0dcc0',
};

export default function ChinaMap({
  markers,
  provinces,
  isDark,
  onCityClick,
  onProvinceClick,
}: ChinaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const callbackRef = useRef({ onCityClick, onProvinceClick });
  useEffect(() => {
    callbackRef.current = { onCityClick, onProvinceClick };
  });

  // Create chart once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const chart = echarts.init(container);
    chartRef.current = chart;

    const onResize = () => {
      // 两类异常触发都要挡住：
      // 1) 实例已 dispose（React StrictMode 双挂载 / 延迟派发的 ResizeObserver 回调）
      // 2) 容器已脱离文档或尺寸为 0（视图切换卸载瞬间）——此时 zrender 内部会崩
      const instance = chartRef.current;
      const el = containerRef.current;
      if (!instance || instance.isDisposed()) return;
      if (!el || !el.isConnected || el.clientWidth === 0 || el.clientHeight === 0) return;
      instance.resize();
    };
    window.addEventListener('resize', onResize);
    const observer = new ResizeObserver(onResize);
    observer.observe(container);

    return () => {
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      chartRef.current = null;
      chart.dispose();
    };
  }, []);

  // (Re)render option when data or theme changes.
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || chart.isDisposed()) return;

    const palette = isDark ? DARK : LIGHT;
    const maxCount = Math.max(1, ...provinces.map((p) => p.photoCount));

    const provinceRegions = provinces.map((p) => ({
      name: p.province,
      itemStyle: {
        areaColor: palette.visitedArea(p.photoCount / maxCount),
      },
    }));

    const cityData = markers.map((m) => ({
      name: m.city,
      value: [...m.coords, m.photos.length] as [number, number, number],
      marker: m,
    }));

    chart.setOption(
      {
        tooltip: {
          trigger: 'item',
          backgroundColor: isDark ? '#0d0c0e' : '#ffffff',
          borderColor: isDark ? '#2f2a24' : '#dfd6c8',
          textStyle: { color: isDark ? '#eee8dd' : '#1c1a18', fontSize: 12 },
          formatter: (params: {
            seriesType?: string;
            name?: string;
            data?: { marker?: CityMarker };
            value?: number[];
          }) => {
            if (params.seriesType === 'scatter' || params.seriesType === 'effectScatter') {
              const marker = params.data?.marker;
              if (!marker) return params.name ?? '';
              return `<strong>${marker.city}</strong><br/>${marker.province}<br/>${marker.photos.length} 张照片<br/>${marker.firstDate} ~ ${marker.lastDate}`;
            }
            const province = provinces.find((p) => p.province === params.name);
            if (!province) return params.name ?? '';
            return `<strong>${province.province}</strong><br/>${province.photoCount} 张照片 · ${province.cities.length} 个城市<br/>${province.cities.join('、')}`;
          },
        },
        geo: {
          map: 'china',
          roam: true,
          scaleLimit: { min: 1, max: 10 },
          zoom: 1.2,
          top: '8%',
          bottom: '8%',
          label: { show: false },
          itemStyle: {
            areaColor: palette.unvisitedArea,
            borderColor: palette.border,
            borderWidth: 0.8,
          },
          emphasis: {
            label: { show: true, color: palette.cityLabel, fontSize: 11 },
            itemStyle: {
              areaColor: isDark ? '#2d2419' : '#e8dcc7',
            },
          },
          select: { disabled: true },
          regions: provinceRegions.map((r) => ({
            name: r.name,
            itemStyle: r.itemStyle,
            emphasis: { itemStyle: { areaColor: isDark ? '#3d3020' : '#dfcfb5' } },
          })),
        },
        series: [
          {
            type: 'effectScatter',
            coordinateSystem: 'geo',
            zlevel: 2,
            data: cityData,
            symbolSize: (value: number[]) => 9 + Math.sqrt(value[2] ?? 1) * 3,
            rippleEffect: { brushType: 'stroke', scale: 2.6, period: 4 },
            itemStyle: { color: palette.dot, shadowBlur: 8, shadowColor: palette.dot },
            emphasis: {
              itemStyle: { color: palette.dotHighlight, shadowBlur: 16 },
              label: {
                show: true,
                formatter: (p: { name?: string }) => p.name ?? '',
                color: palette.cityLabel,
                fontSize: 12,
                fontWeight: 600,
                position: 'top',
              },
            },
            label: {
              show: false,
              formatter: (p: { name?: string }) => p.name ?? '',
              color: palette.cityLabel,
              fontSize: 10,
              position: 'right',
              distance: 4,
            },
          },
        ],
      },
      true,
    );

    const handleClick = (params: unknown) => {
      const p = params as {
        componentType?: string;
        seriesType?: string;
        name?: string;
        data?: { marker?: CityMarker };
      };
      if ((p.seriesType === 'scatter' || p.seriesType === 'effectScatter') && p.data?.marker) {
        callbackRef.current.onCityClick?.(p.data.marker);
      } else if (p.componentType === 'geo' || p.seriesType === 'map') {
        const province = provinces.find((item) => item.province === p.name);
        if (province) callbackRef.current.onProvinceClick?.(province.province);
      }
    };

    chart.on('click', handleClick);
    return () => {
      if (!chart.isDisposed()) {
        chart.off('click', handleClick);
      }
    };
  }, [markers, provinces, isDark]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[480px] md:h-[620px]"
      role="img"
      aria-label="中国旅行地图"
    />
  );
}
