from pathlib import Path
import struct,zlib,math
root=Path(__file__).parent
def png(n):
  rows=[]
  for y in range(n):
    row=bytearray([0])
    for x in range(n):
      a=(x+.5)/n; b=(y+.5)/n
      # deep forest square, two upright strokes and a clean diagonal mark
      bg=(24,60,54)
      vertical=(.29<a<.39 or .61<a<.71) and .28<b<.72
      diagonal=.32<a<.68 and .28<b<.72 and abs((a-.34)-((b-.30)*.77))<.055
      dot=(a-.75)**2+(b-.74)**2<.035**2
      col=(216,234,185) if dot else ((255,254,250) if vertical or diagonal else bg)
      row.extend(col)
    rows.append(row)
  def chunk(t,d):return struct.pack('!I',len(d))+t+d+struct.pack('!I',zlib.crc32(t+d)&0xffffffff)
  return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!2I5B',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows),9))+chunk(b'IEND',b'')
for n in [192,512]:(root/f'icon-{n}.png').write_bytes(png(n))
