import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '@/constants/theme';

interface PanahProps {
  angleDeg?: number;
  size?: number;
  tone?: 'white' | 'amber' | 'orange' | 'navy';
}

const TONE_COLORS = {
  white: Colors.white,
  amber: Colors.dark.amber,
  orange: Colors.orange,
  navy: Colors.navy,
} as const;

/**
 * Panah arah rambu jalan (bukan ikon Phosphor). 0 derajat = menghadap utara (atas).
 */
export function Panah({ angleDeg = 0, size = 48, tone = 'white' }: PanahProps) {
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          transform: [{ rotate: `${angleDeg}deg` }],
        },
      ]}
      accessibilityLabel={`Arah ${Math.round(angleDeg)} derajat`}
    >
      <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <Path
          d="M24 5L40 23H30V43H18V23H8L24 5Z"
          fill={TONE_COLORS[tone]}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
