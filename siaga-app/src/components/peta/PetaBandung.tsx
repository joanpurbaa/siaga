import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { CrosshairIcon } from 'phosphor-react-native/src/icons/Crosshair';
import { Colors, Layout, Shadow, Type } from '@/constants/theme';
import type { PointItem } from '@/data/types';
import { USER_POSITION } from '@/data/mock';
import { Piktogram } from '@/components/ui/Piktogram';

interface PetaBandungProps {
  points: PointItem[];
  selectedId?: string;
  onSelectPoint?: (point: PointItem) => void;
  routeTarget?: PointItem;
  showCenterPin?: boolean;
  height?: number;
}

const BOUNDS = {
  minLng: 107.606,
  maxLng: 107.625,
  minLat: -6.921,
  maxLat: -6.900,
};

function project(lngLat: [number, number], width: number, height: number) {
  const x = ((lngLat[0] - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * width;
  const y = ((BOUNDS.maxLat - lngLat[1]) / (BOUNDS.maxLat - BOUNDS.minLat)) * height;
  return {
    x: Math.max(24, Math.min(width - 24, x)),
    y: Math.max(24, Math.min(height - 24, y)),
  };
}

/**
 * Kanvas peta vektor offline Kota Bandung (palet DS §2.8) dengan Pin, PosisiSaya, ZonaBahaya, dan garis rute.
 */
export function PetaBandung({
  points,
  selectedId,
  onSelectPoint,
  routeTarget,
  showCenterPin = false,
  height = 460,
}: PetaBandungProps) {
  const width = 390;
  const userPos = project(USER_POSITION, width, height);
  const targetPos = routeTarget ? project(routeTarget.lngLat, width, height) : null;

  const routePath = targetPos
    ? `${userPos.x},${userPos.y} ${userPos.x + 28},${userPos.y - 24} ${targetPos.x - 16},${targetPos.y + 18} ${targetPos.x},${targetPos.y}`
    : '';

  return (
    <View style={[styles.container, { height }]}>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Daratan */}
        <Rect x={0} y={0} width={width} height={height} fill={Colors.map.land} />

        {/* Taman Maluku & Saparua */}
        <Rect x={140} y={130} width={96} height={74} rx={8} fill={Colors.map.park} />
        <Rect x={250} y={55} width={88} height={60} rx={8} fill={Colors.map.park} />

        {/* Sungai Cikapundung */}
        <Path
          d={`M 68 0 Q 82 140 60 280 T 76 ${height}`}
          stroke={Colors.map.water}
          strokeWidth={14}
          fill="none"
        />

        {/* Blok bangunan */}
        <Rect x={92} y={70} width={36} height={24} rx={2} fill={Colors.map.building} />
        <Rect x={100} y={240} width={44} height={32} rx={2} fill={Colors.map.building} />
        <Rect x={210} y={250} width={54} height={30} rx={2} fill={Colors.map.building} />
        <Rect x={260} y={160} width={42} height={36} rx={2} fill={Colors.map.building} />

        {/* Jalan utama dengan tepi */}
        {[80, 175, 275, 360].map((y) => (
          <Line
            key={`h-${y}`}
            x1={0}
            y1={y}
            x2={width}
            y2={y - 12}
            stroke={Colors.map.roadEdge}
            strokeWidth={9}
          />
        ))}
        {[115, 225, 315].map((x) => (
          <Line
            key={`v-${x}`}
            x1={x}
            y1={0}
            x2={x + 14}
            y2={height}
            stroke={Colors.map.roadEdge}
            strokeWidth={9}
          />
        ))}
        {[80, 175, 275, 360].map((y) => (
          <Line
            key={`hi-${y}`}
            x1={0}
            y1={y}
            x2={width}
            y2={y - 12}
            stroke={Colors.map.road}
            strokeWidth={6}
          />
        ))}
        {[115, 225, 315].map((x) => (
          <Line
            key={`vi-${x}`}
            x1={x}
            y1={0}
            x2={x + 14}
            y2={height}
            stroke={Colors.map.road}
            strokeWidth={6}
          />
        ))}

        {/* Label jalan */}
        <SvgText x={142} y={76} fill={Colors.map.label} fontSize={10} fontWeight="600">
          Jl. Diponegoro
        </SvgText>
        <SvgText x={136} y={172} fill={Colors.map.label} fontSize={10} fontWeight="600">
          Jl. Banda / Saparua
        </SvgText>
        <SvgText x={126} y={272} fill={Colors.map.label} fontSize={10} fontWeight="600">
          Jl. Sumatra
        </SvgText>

        {/* Zona Bahaya */}
        {points
          .filter((p) => p.cat === 'bahaya')
          .map((hz) => {
            const pos = project(hz.lngLat, width, height);
            return (
              <Circle
                key={hz.id}
                cx={pos.x}
                cy={pos.y}
                r={30}
                fill="rgba(255, 194, 26, 0.35)"
                stroke={Colors.yellow}
                strokeWidth={2}
              />
            );
          })}

        {/* Garis Rute (biru 7px di atas tepi putih 12px) */}
        {routePath ? (
          <>
            <Polyline
              points={routePath}
              fill="none"
              stroke={Colors.white}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Polyline
              points={routePath}
              fill="none"
              stroke={Colors.blue}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : null}

        {/* Posisi Saya */}
        <Circle cx={userPos.x} cy={userPos.y} r={14} fill="rgba(255, 122, 31, 0.25)" />
        <Circle
          cx={userPos.x}
          cy={userPos.y}
          r={8}
          fill={Colors.orange}
          stroke={Colors.white}
          strokeWidth={2.5}
        />
      </Svg>

      {/* Pin interaktif */}
      {points.map((pt) => {
        const pos = project(pt.lngLat, width, height);
        const isSelected = pt.id === selectedId;
        return (
          <Pressable
            key={pt.id}
            onPress={() => onSelectPoint?.(pt)}
            accessibilityRole="button"
            accessibilityLabel={pt.name}
            style={[
              styles.pinWrap,
              {
                left: `${(pos.x / width) * 100}%`,
                top: pos.y - 34,
                transform: [{ translateX: -16 }, { scale: isSelected ? 1.15 : 1 }],
              },
            ]}
          >
            <View style={[styles.pinBox, Shadow.pin, isSelected && styles.pinBoxSelected]}>
              <Piktogram category={pt.cat} size={28} />
            </View>
            <View style={styles.pinStem} />
          </Pressable>
        );
      })}

      {/* Bidikan Tengah untuk layar tambah titik petugas */}
      {showCenterPin ? (
        <View style={styles.centerTarget} pointerEvents="none">
          <CrosshairIcon size={36} weight="bold" color={Colors.navy} />
        </View>
      ) : null}

      {/* Atribusi wajib OpenStreetMap */}
      <View style={styles.attrib}>
        <Text style={styles.attribText}>© OpenStreetMap</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: Colors.map.land,
    overflow: 'hidden',
    position: 'relative',
  },
  pinWrap: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinBox: {
    padding: 2,
    borderRadius: Layout.controlRadius,
    backgroundColor: Colors.white,
  },
  pinBoxSelected: {
    borderWidth: 2,
    borderColor: Colors.orange,
  },
  pinStem: {
    width: 3,
    height: 8,
    backgroundColor: Colors.navy,
  },
  centerTarget: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attrib: {
    position: 'absolute',
    right: 8,
    top: 8,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  attribText: {
    ...Type.tab,
    fontSize: 10,
    color: Colors.text2,
  },
});
