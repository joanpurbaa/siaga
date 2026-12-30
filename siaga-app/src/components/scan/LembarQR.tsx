import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import QRCode from 'qrcode';
import Svg, { Rect } from 'react-native-svg';
import { Colors, Layout, Type } from '@/constants/theme';
import { Segel } from '@/components/ui/Segel';

interface LembarQRProps {
  title: string;
  caption: string;
  payload: string;
  signed?: boolean;
  codeText?: string;
  size?: number;
}

/**
 * Lembar QR standar: pita biru di atas, QR di tengah, keterangan di bawah.
 */
export function LembarQR({
  title,
  caption,
  payload,
  signed = true,
  codeText,
  size = 220,
}: LembarQRProps) {
  const matrix = useMemo(() => {
    const qr = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const cells: { x: number; y: number }[] = [];
    for (let r = 0; r < count; r += 1) {
      for (let c = 0; c < count; c += 1) {
        if (qr.modules.get(r, c)) {
          cells.push({ x: c, y: r });
        }
      }
    }
    return { count, cells };
  }, [payload]);

  const cellSize = size / matrix.count;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{title}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.qrFrame}>
          <Svg width={size} height={size}>
            <Rect x={0} y={0} width={size} height={size} fill={Colors.white} />
            {matrix.cells.map((cell, idx) => (
              <Rect
                key={idx}
                x={cell.x * cellSize}
                y={cell.y * cellSize}
                width={Math.ceil(cellSize)}
                height={Math.ceil(cellSize)}
                fill={Colors.navy}
              />
            ))}
          </Svg>
        </View>

        {codeText ? <Text style={styles.code}>{codeText}</Text> : null}
        {signed ? <Segel compact /> : null}
        <Text style={styles.caption}>{caption}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.boardRadius,
    borderWidth: 1,
    borderColor: Colors.line,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: Colors.blue,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerText: {
    ...Type.sign,
    color: Colors.white,
    textAlign: 'center',
  },
  body: {
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  qrFrame: {
    padding: 10,
    backgroundColor: Colors.white,
    borderRadius: Layout.controlRadius,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  code: {
    ...Type.monoL,
    color: Colors.text,
    textAlign: 'center',
  },
  caption: {
    ...Type.sm,
    color: Colors.text2,
    textAlign: 'center',
  },
});
