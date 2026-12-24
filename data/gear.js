// Cameras, lenses and phones offered on the gear page, and what each shot in the lessons needs.

// Web address of the Google Sheet that collects shared gear lists (see tools/gear-sheet.gs).
// If this is empty, the gear page does not offer sharing and nothing is sent anywhere.
const GEAR_SHEET = 'https://script.google.com/macros/s/AKfycbzI5Ic6mmviRtsHd91PGvPq63Zo6EsqC9jPUaZ4p1q_qhO_HIbbHRSzyV9N_4ZXZKzZ1g/exec';

// Focal lengths look different on different sensor sizes. This is the usual full-frame "crop factor".
const CROP = { full: 1, apsc: 1.5, canon: 1.6, mft: 2, inch: 2.7 };

// Camera: [id, name, mount, sensor, built-in flash]. A fixed lens goes in as [shortest mm, longest mm, f-number].
const CAMERAS = {
  Canon: [
    ['t3', 'Canon Rebel T3 / 1100D', 'EF', 'canon', 1],
    ['t5', 'Canon Rebel T5 / 1200D', 'EF', 'canon', 1], ['t6', 'Canon Rebel T6 / 1300D', 'EF', 'canon', 1], ['t7', 'Canon Rebel T7 / 2000D', 'EF', 'canon', 1], ['t100', 'Canon Rebel T100 / 4000D', 'EF', 'canon', 1],
    ['t3i', 'Canon Rebel T3i / 600D', 'EF', 'canon', 1], ['t5i', 'Canon Rebel T5i / 700D', 'EF', 'canon', 1], ['t6i', 'Canon Rebel T6i / 750D', 'EF', 'canon', 1], ['t7i', 'Canon Rebel T7i / 800D', 'EF', 'canon', 1], ['t8i', 'Canon Rebel T8i / 850D', 'EF', 'canon', 1],
    ['sl2', 'Canon Rebel SL2 / 200D', 'EF', 'canon', 1], ['sl3', 'Canon Rebel SL3 / 250D', 'EF', 'canon', 1], ['70d', 'Canon EOS 70D', 'EF', 'canon', 1], ['80d', 'Canon EOS 80D', 'EF', 'canon', 1], ['90d', 'Canon EOS 90D', 'EF', 'canon', 1], ['7d2', 'Canon EOS 7D Mark II', 'EF', 'canon', 1],
    ['6d', 'Canon EOS 6D', 'EF', 'full', 0], ['6d2', 'Canon EOS 6D Mark II', 'EF', 'full', 0], ['5d3', 'Canon EOS 5D Mark III', 'EF', 'full', 0], ['5d4', 'Canon EOS 5D Mark IV', 'EF', 'full', 0],
    ['m50', 'Canon EOS M50 / M50 Mark II', 'EF-M', 'canon', 1], ['m200', 'Canon EOS M200', 'EF-M', 'canon', 1],
    ['r100', 'Canon EOS R100', 'RF', 'canon', 1], ['r50', 'Canon EOS R50', 'RF', 'canon', 1], ['r50v', 'Canon EOS R50 V', 'RF', 'canon', 0], ['r10', 'Canon EOS R10', 'RF', 'canon', 1], ['r7', 'Canon EOS R7', 'RF', 'canon', 0],
    ['rp', 'Canon EOS RP', 'RF', 'full', 0], ['r', 'Canon EOS R', 'RF', 'full', 0], ['r8', 'Canon EOS R8', 'RF', 'full', 0], ['r8ii', 'Canon EOS R8 Mark II', 'RF', 'full', 0], ['r6', 'Canon EOS R6', 'RF', 'full', 0], ['r6ii', 'Canon EOS R6 Mark II', 'RF', 'full', 0], ['r6iii', 'Canon EOS R6 Mark III', 'RF', 'full', 0], ['r5', 'Canon EOS R5', 'RF', 'full', 0], ['r5ii', 'Canon EOS R5 Mark II', 'RF', 'full', 0],
    ['g7x3', 'Canon PowerShot G7 X Mark III', 'fixed', 'inch', 1, [8.8, 36.8, 1.8]],
  ],
  Nikon: [
    ['d3300', 'Nikon D3300', 'F', 'apsc', 1], ['d3400', 'Nikon D3400', 'F', 'apsc', 1], ['d3500', 'Nikon D3500', 'F', 'apsc', 1], ['d5300', 'Nikon D5300', 'F', 'apsc', 1], ['d5500', 'Nikon D5500', 'F', 'apsc', 1], ['d5600', 'Nikon D5600', 'F', 'apsc', 1], ['d7100', 'Nikon D7100', 'F', 'apsc', 1], ['d7200', 'Nikon D7200', 'F', 'apsc', 1], ['d7500', 'Nikon D7500', 'F', 'apsc', 1], ['d500', 'Nikon D500', 'F', 'apsc', 0],
    ['d610', 'Nikon D610', 'F', 'full', 1], ['d750', 'Nikon D750', 'F', 'full', 1], ['d780', 'Nikon D780', 'F', 'full', 0], ['d810', 'Nikon D810', 'F', 'full', 1], ['d850', 'Nikon D850', 'F', 'full', 0],
    ['z30', 'Nikon Z30', 'Z', 'apsc', 0], ['z50', 'Nikon Z50', 'Z', 'apsc', 1], ['z50ii', 'Nikon Z50II', 'Z', 'apsc', 1], ['z70', 'Nikon Z70', 'Z', 'apsc', 0], ['zfc', 'Nikon Zfc', 'Z', 'apsc', 0],
    ['z5', 'Nikon Z5', 'Z', 'full', 0], ['z5ii', 'Nikon Z5II', 'Z', 'full', 0], ['z6', 'Nikon Z6 / Z6II', 'Z', 'full', 0], ['z6iii', 'Nikon Z6III', 'Z', 'full', 0], ['z7', 'Nikon Z7 / Z7II', 'Z', 'full', 0], ['zf', 'Nikon Zf', 'Z', 'full', 0], ['z8', 'Nikon Z8', 'Z', 'full', 0], ['z9', 'Nikon Z9', 'Z', 'full', 0],
  ],
  Sony: [
    ['a6000', 'Sony a6000', 'E', 'apsc', 1], ['a6100', 'Sony a6100', 'E', 'apsc', 1], ['a6300', 'Sony a6300', 'E', 'apsc', 1], ['a6400', 'Sony a6400', 'E', 'apsc', 1], ['a6500', 'Sony a6500', 'E', 'apsc', 1], ['a6600', 'Sony a6600', 'E', 'apsc', 0], ['a6700', 'Sony a6700', 'E', 'apsc', 0], ['zve10', 'Sony ZV-E10', 'E', 'apsc', 0], ['zve10ii', 'Sony ZV-E10 II', 'E', 'apsc', 0],
    ['a7ii', 'Sony a7 II', 'E', 'full', 0], ['a7iii', 'Sony a7 III', 'E', 'full', 0], ['a7iv', 'Sony a7 IV', 'E', 'full', 0], ['a7v', 'Sony a7 V', 'E', 'full', 0], ['a7c', 'Sony a7C / a7C II', 'E', 'full', 0], ['a7riii', 'Sony a7R III', 'E', 'full', 0], ['a7riv', 'Sony a7R IV', 'E', 'full', 0], ['a7rv', 'Sony a7R V', 'E', 'full', 0], ['a7rvi', 'Sony a7R VI', 'E', 'full', 0], ['a9', 'Sony a9 series', 'E', 'full', 0], ['a1', 'Sony a1 / a1 II', 'E', 'full', 0],
    ['rx100vii', 'Sony RX100 VII', 'fixed', 'inch', 1, [9, 72, 2.8]],
  ],
  Fujifilm: [
    ['xt20', 'Fujifilm X-T20', 'X', 'apsc', 1], ['xt30', 'Fujifilm X-T30 / X-T30 II', 'X', 'apsc', 1], ['xt30iii', 'Fujifilm X-T30 III', 'X', 'apsc', 1], ['xt50', 'Fujifilm X-T50', 'X', 'apsc', 1], ['xt3', 'Fujifilm X-T3', 'X', 'apsc', 0], ['xt4', 'Fujifilm X-T4', 'X', 'apsc', 0], ['xt5', 'Fujifilm X-T5', 'X', 'apsc', 0], ['xt6', 'Fujifilm X-T6', 'X', 'apsc', 0], ['xs10', 'Fujifilm X-S10', 'X', 'apsc', 1], ['xs20', 'Fujifilm X-S20', 'X', 'apsc', 1], ['xm5', 'Fujifilm X-M5', 'X', 'apsc', 0], ['xe4', 'Fujifilm X-E4', 'X', 'apsc', 0], ['xe5', 'Fujifilm X-E5', 'X', 'apsc', 0], ['xh2', 'Fujifilm X-H2 / X-H2S', 'X', 'apsc', 0],
    ['x100', 'Fujifilm X100V / X100VI', 'fixed', 'apsc', 1, [23, 23, 2]],
  ],
  'OM System and Olympus': [
    ['em10', 'Olympus OM-D E-M10 series', 'MFT', 'mft', 1], ['em5', 'Olympus OM-D E-M5 series', 'MFT', 'mft', 0], ['em1', 'Olympus OM-D E-M1 series', 'MFT', 'mft', 0], ['epl10', 'Olympus PEN E-PL series', 'MFT', 'mft', 0], ['om1', 'OM System OM-1 / Mark II', 'MFT', 'mft', 0], ['om3', 'OM System OM-3', 'MFT', 'mft', 0], ['om5', 'OM System OM-5 / Mark II', 'MFT', 'mft', 0],
  ],
  Panasonic: [
    ['g7', 'Panasonic Lumix G7', 'MFT', 'mft', 1], ['g85', 'Panasonic Lumix G85', 'MFT', 'mft', 1], ['gx85', 'Panasonic Lumix GX85', 'MFT', 'mft', 1], ['g9', 'Panasonic Lumix G9 / G9 II', 'MFT', 'mft', 0], ['gh', 'Panasonic Lumix GH series', 'MFT', 'mft', 0],
    ['s5', 'Panasonic Lumix S5', 'L', 'full', 0], ['s5ii', 'Panasonic Lumix S5 II', 'L', 'full', 0], ['s9', 'Panasonic Lumix S9', 'L', 'full', 0], ['s1ii', 'Panasonic Lumix S1 II series', 'L', 'full', 0],
  ],
  'Pentax and Ricoh': [
    ['k70', 'Pentax K-70 / KF', 'K', 'apsc', 1], ['k3iii', 'Pentax K-3 Mark III', 'K', 'apsc', 0], ['k1', 'Pentax K-1 series', 'K', 'full', 0],
    ['gr3', 'Ricoh GR III', 'fixed', 'apsc', 0, [18.3, 18.3, 2.8]], ['gr3x', 'Ricoh GR IIIx', 'fixed', 'apsc', 0, [26.1, 26.1, 2.8]], ['gr4', 'Ricoh GR IV', 'fixed', 'apsc', 0, [18.3, 18.3, 2.8]],
  ],
};

// Lens: [id, name, shortest mm, longest mm, lowest f-number at the short end, at the long end, small-sensor only]
const LENSES = {
  EF: [
    ['efs1855', 'Canon EF-S 18-55mm', 18, 55, 3.5, 5.6, 1], ['ef75300', 'Canon EF 75-300mm', 75, 300, 4, 5.6], ['ef50', 'Canon EF 50mm f/1.8', 50, 50, 1.8, 1.8], ['efs55250', 'Canon EF-S 55-250mm', 55, 250, 4, 5.6, 1], ['efs18135', 'Canon EF-S 18-135mm', 18, 135, 3.5, 5.6, 1], ['efs1018', 'Canon EF-S 10-18mm', 10, 18, 4.5, 5.6, 1], ['efs24', 'Canon EF-S 24mm f/2.8', 24, 24, 2.8, 2.8, 1], ['ef40', 'Canon EF 40mm f/2.8', 40, 40, 2.8, 2.8], ['efs60', 'Canon EF-S 60mm f/2.8 Macro', 60, 60, 2.8, 2.8, 1],
    ['ef2470', 'Canon EF 24-70mm f/2.8', 24, 70, 2.8, 2.8], ['ef24105', 'Canon EF 24-105mm f/4', 24, 105, 4, 4], ['ef70200', 'Canon EF 70-200mm f/2.8', 70, 200, 2.8, 2.8], ['ef70200f4', 'Canon EF 70-200mm f/4', 70, 200, 4, 4], ['ef70300', 'Canon EF 70-300mm', 70, 300, 4, 5.6], ['ef85', 'Canon EF 85mm f/1.8', 85, 85, 1.8, 1.8], ['ef100', 'Canon EF 100mm f/2.8 Macro', 100, 100, 2.8, 2.8], ['efsig1750', 'Sigma 17-50mm f/2.8 (Canon EF)', 17, 50, 2.8, 2.8, 1], ['efsig1835', 'Sigma 18-35mm f/1.8 (Canon EF)', 18, 35, 1.8, 1.8, 1],
  ],
  'EF-M': [['efm1545', 'Canon EF-M 15-45mm', 15, 45, 3.5, 6.3], ['efm18150', 'Canon EF-M 18-150mm', 18, 150, 3.5, 6.3], ['efm55200', 'Canon EF-M 55-200mm', 55, 200, 4.5, 6.3], ['efm22', 'Canon EF-M 22mm f/2', 22, 22, 2, 2]],
  RF: [
    ['rfs1845', 'Canon RF-S 18-45mm', 18, 45, 4.5, 6.3, 1], ['rfs18150', 'Canon RF-S 18-150mm', 18, 150, 3.5, 6.3, 1], ['rfs55210', 'Canon RF-S 55-210mm', 55, 210, 5, 7.1, 1], ['rfs1018', 'Canon RF-S 10-18mm', 10, 18, 4.5, 6.3, 1],
    ['rf50', 'Canon RF 50mm f/1.8', 50, 50, 1.8, 1.8], ['rf35', 'Canon RF 35mm f/1.8', 35, 35, 1.8, 1.8], ['rf16', 'Canon RF 16mm f/2.8', 16, 16, 2.8, 2.8], ['rf28', 'Canon RF 28mm f/2.8', 28, 28, 2.8, 2.8], ['rf85', 'Canon RF 85mm f/2', 85, 85, 2, 2],
    ['rf2450', 'Canon RF 24-50mm', 24, 50, 4.5, 6.3], ['rf24105', 'Canon RF 24-105mm f/4-7.1', 24, 105, 4, 7.1], ['rf24105l', 'Canon RF 24-105mm f/4L', 24, 105, 4, 4], ['rf2870', 'Canon RF 28-70mm f/2.8', 28, 70, 2.8, 2.8], ['rf2470', 'Canon RF 24-70mm f/2.8', 24, 70, 2.8, 2.8], ['rf75300', 'Canon RF 75-300mm', 75, 300, 4, 5.6], ['rf100400', 'Canon RF 100-400mm', 100, 400, 5.6, 8], ['rf70200', 'Canon RF 70-200mm f/2.8', 70, 200, 2.8, 2.8], ['rf70200f4', 'Canon RF 70-200mm f/4', 70, 200, 4, 4],
  ],
  F: [
    ['f1855', 'Nikon AF-P/AF-S DX 18-55mm', 18, 55, 3.5, 5.6, 1], ['f70300dx', 'Nikon AF-P DX 70-300mm', 70, 300, 4.5, 6.3, 1], ['f55200', 'Nikon DX 55-200mm', 55, 200, 4, 5.6, 1], ['f55300', 'Nikon DX 55-300mm', 55, 300, 4.5, 5.6, 1], ['f18140', 'Nikon DX 18-140mm', 18, 140, 3.5, 5.6, 1], ['f35dx', 'Nikon DX 35mm f/1.8', 35, 35, 1.8, 1.8, 1],
    ['f50', 'Nikon AF-S 50mm f/1.8', 50, 50, 1.8, 1.8], ['f85', 'Nikon AF-S 85mm f/1.8', 85, 85, 1.8, 1.8], ['f2470', 'Nikon 24-70mm f/2.8', 24, 70, 2.8, 2.8], ['f24120', 'Nikon 24-120mm f/4', 24, 120, 4, 4], ['f70200', 'Nikon 70-200mm f/2.8', 70, 200, 2.8, 2.8], ['f70300', 'Nikon 70-300mm', 70, 300, 4.5, 5.6], ['f200500', 'Nikon 200-500mm', 200, 500, 5.6, 5.6],
  ],
  Z: [
    ['z1650', 'Nikon Z DX 16-50mm f/3.5-6.3', 16, 50, 3.5, 6.3, 1], ['z50250', 'Nikon Z DX 50-250mm', 50, 250, 4.5, 6.3, 1], ['z18140', 'Nikon Z DX 18-140mm', 18, 140, 3.5, 6.3, 1], ['z1228', 'Nikon Z DX 12-28mm', 12, 28, 3.5, 5.6, 1], ['z24dx', 'Nikon Z DX 24mm f/1.7', 24, 24, 1.7, 1.7, 1],
    ['z40', 'Nikon Z 40mm f/2', 40, 40, 2, 2], ['z28', 'Nikon Z 28mm f/2.8', 28, 28, 2.8, 2.8], ['z35', 'Nikon Z 35mm f/1.4 or f/1.8', 35, 35, 1.8, 1.8], ['z50s', 'Nikon Z 50mm f/1.4 or f/1.8', 50, 50, 1.8, 1.8], ['z85', 'Nikon Z 85mm f/1.8', 85, 85, 1.8, 1.8], ['z2450', 'Nikon Z 24-50mm', 24, 50, 4, 6.3], ['z2470f4', 'Nikon Z 24-70mm f/4', 24, 70, 4, 4], ['z2470', 'Nikon Z 24-70mm f/2.8', 24, 70, 2.8, 2.8], ['z24120', 'Nikon Z 24-120mm f/4', 24, 120, 4, 4], ['z24200', 'Nikon Z 24-200mm', 24, 200, 4, 6.3], ['z28400', 'Nikon Z 28-400mm', 28, 400, 4, 8], ['z70180', 'Nikon Z 70-180mm f/2.8', 70, 180, 2.8, 2.8], ['z180600', 'Nikon Z 180-600mm', 180, 600, 5.6, 6.3],
  ],
  E: [
    ['e1650', 'Sony E 16-50mm f/3.5-5.6', 16, 50, 3.5, 5.6, 1], ['e55210', 'Sony E 55-210mm', 55, 210, 4.5, 6.3, 1], ['e18135', 'Sony E 18-135mm', 18, 135, 3.5, 5.6, 1], ['e70350', 'Sony E 70-350mm G', 70, 350, 4.5, 6.3, 1], ['e35', 'Sony E 35mm f/1.8', 35, 35, 1.8, 1.8, 1], ['e11', 'Sony E 11mm f/1.8', 11, 11, 1.8, 1.8, 1], ['e1018', 'Sony E 10-18mm f/4', 10, 18, 4, 4, 1], ['esig1850', 'Sigma 18-50mm f/2.8 (Sony E)', 18, 50, 2.8, 2.8, 1], ['etam1770', 'Tamron 17-70mm f/2.8 (Sony E)', 17, 70, 2.8, 2.8, 1], ['esig30', 'Sigma 30mm f/1.4 (Sony E)', 30, 30, 1.4, 1.4, 1], ['esig56', 'Sigma 56mm f/1.4 (Sony E)', 56, 56, 1.4, 1.4, 1],
    ['fe2870', 'Sony FE 28-70mm', 28, 70, 3.5, 5.6], ['fe2860', 'Sony FE 28-60mm', 28, 60, 4, 5.6], ['fe50', 'Sony FE 50mm f/1.8', 50, 50, 1.8, 1.8], ['fe35', 'Sony FE 35mm f/1.8', 35, 35, 1.8, 1.8], ['fe85', 'Sony FE 85mm f/1.8', 85, 85, 1.8, 1.8], ['fe24105', 'Sony FE 24-105mm f/4', 24, 105, 4, 4], ['fe2470', 'Sony FE 24-70mm f/2.8', 24, 70, 2.8, 2.8], ['fe70200', 'Sony FE 70-200mm f/2.8', 70, 200, 2.8, 2.8], ['fe70200f4', 'Sony FE 70-200mm f/4', 70, 200, 4, 4], ['fe70300', 'Sony FE 70-300mm', 70, 300, 4.5, 5.6], ['fe200600', 'Sony FE 200-600mm', 200, 600, 5.6, 6.3], ['etam2875', 'Tamron 28-75mm f/2.8 (Sony E)', 28, 75, 2.8, 2.8],
  ],
  X: [
    ['xc1545', 'Fujifilm XC 15-45mm', 15, 45, 3.5, 5.6], ['xf1855', 'Fujifilm XF 18-55mm', 18, 55, 2.8, 4], ['xf1650', 'Fujifilm XF 16-50mm', 16, 50, 2.8, 4.8], ['xf1680', 'Fujifilm XF 16-80mm f/4', 16, 80, 4, 4], ['xf18135', 'Fujifilm XF 18-135mm', 18, 135, 3.5, 5.6], ['xc50230', 'Fujifilm XC 50-230mm', 50, 230, 4.5, 6.7], ['xf55200', 'Fujifilm XF 55-200mm', 55, 200, 3.5, 4.8], ['xf70300', 'Fujifilm XF 70-300mm', 70, 300, 4, 5.6], ['xf23', 'Fujifilm 23mm f/2 or f/2.8', 23, 23, 2.8, 2.8], ['xf27', 'Fujifilm XF 27mm f/2.8', 27, 27, 2.8, 2.8], ['xf35', 'Fujifilm 35mm f/2', 35, 35, 2, 2], ['xf50', 'Fujifilm XF 50mm f/2', 50, 50, 2, 2], ['xf56', 'Fujifilm XF 56mm f/1.2', 56, 56, 1.2, 1.2], ['xf1655', 'Fujifilm XF 16-55mm f/2.8', 16, 55, 2.8, 2.8],
  ],
  MFT: [
    ['m1442', 'Olympus 14-42mm', 14, 42, 3.5, 5.6], ['mp1442', 'Panasonic 14-42mm', 14, 42, 3.5, 5.6], ['m40150', 'Olympus 40-150mm f/4-5.6', 40, 150, 4, 5.6], ['mp45150', 'Panasonic 45-150mm', 45, 150, 4, 5.6], ['mp1260', 'Panasonic 12-60mm', 12, 60, 3.5, 5.6], ['m1240', 'Olympus / OM 12-40mm f/2.8', 12, 40, 2.8, 2.8], ['m1245', 'Olympus / OM 12-45mm f/4', 12, 45, 4, 4], ['m14150', 'Olympus / OM 14-150mm', 14, 150, 4, 5.6], ['m75300', 'Olympus / OM 75-300mm', 75, 300, 4.8, 6.7], ['mp100300', 'Panasonic 100-300mm', 100, 300, 4, 5.6], ['mp25', 'Panasonic or Olympus 25mm f/1.7 or f/1.8', 25, 25, 1.8, 1.8], ['m45', 'Olympus / OM 45mm f/1.8', 45, 45, 1.8, 1.8], ['m17', 'Olympus / OM 17mm f/1.8', 17, 17, 1.8, 1.8],
  ],
  L: [['l2060', 'Panasonic S 20-60mm', 20, 60, 3.5, 5.6], ['l50', 'Panasonic S 50mm f/1.8', 50, 50, 1.8, 1.8], ['l85', 'Panasonic S 85mm f/1.8', 85, 85, 1.8, 1.8], ['l24105', 'Panasonic S 24-105mm f/4', 24, 105, 4, 4], ['l28200', 'Panasonic S 28-200mm', 28, 200, 4, 7.1], ['l70300', 'Panasonic S 70-300mm', 70, 300, 4.5, 5.6], ['lsig2870', 'Sigma 28-70mm f/2.8 (L)', 28, 70, 2.8, 2.8]],
  K: [['k1855', 'Pentax DA 18-55mm', 18, 55, 3.5, 5.6, 1], ['k18135', 'Pentax DA 18-135mm', 18, 135, 3.5, 5.6, 1], ['k55300', 'Pentax DA 55-300mm', 55, 300, 4.5, 6.3, 1], ['k50', 'Pentax DA 50mm f/1.8', 50, 50, 1.8, 1.8], ['k35', 'Pentax DA 35mm f/2.4', 35, 35, 2.4, 2.4], ['k28105', 'Pentax FA 28-105mm', 28, 105, 3.5, 5.6]],
};
// Lenses for an older mount that work on a newer camera through the maker's adapter.
const ADAPTS = { RF: 'EF', 'EF-M': 'EF', Z: 'F' };

// Flagship phones released from 2024 to 2026. Each number is a zoom button with real glass or an
// optical-quality crop behind it. The first is the ultrawide. "w" is the 1x camera's full-frame mm.
const PHONES = {
  Apple: [
    ['ip16', 'iPhone 16 / 16 Plus', 2024, [0.5, 1, 2], 26], ['ip16p', 'iPhone 16 Pro / Pro Max', 2024, [0.5, 1, 2, 5], 24],
    ['ip17', 'iPhone 17', 2025, [0.5, 1, 2], 26], ['ipair', 'iPhone Air', 2025, [1, 2], 26], ['ip17p', 'iPhone 17 Pro / Pro Max', 2025, [0.5, 1, 2, 4, 8], 24],
    ['ip18p', 'iPhone 18 Pro / Pro Max', 2026, [0.5, 1, 2, 4, 8], 24], ['ipduo', 'iPhone Duo', 2026, [0.5, 1, 2], 26],
  ],
  Samsung: [
    ['s24', 'Samsung Galaxy S24 / S24+', 2024, [0.6, 1, 2, 3], 24], ['s24u', 'Samsung Galaxy S24 Ultra', 2024, [0.6, 1, 2, 3, 5], 24], ['zf6', 'Samsung Galaxy Z Fold6', 2024, [0.6, 1, 2, 3], 24], ['zl6', 'Samsung Galaxy Z Flip6', 2024, [0.5, 1, 2], 24],
    ['s25', 'Samsung Galaxy S25', 2025, [0.6, 1, 2, 3], 24], ['s25p', 'Samsung Galaxy S25+', 2025, [0.6, 1, 2, 3], 24], ['s25u', 'Samsung Galaxy S25 Ultra', 2025, [0.6, 1, 2, 3, 5], 24], ['s25e', 'Samsung Galaxy S25 Edge', 2025, [0.6, 1, 2], 24], ['zf7', 'Samsung Galaxy Z Fold7', 2025, [0.6, 1, 2, 3], 24], ['zl7', 'Samsung Galaxy Z Flip7', 2025, [0.5, 1, 2], 24],
    ['s26', 'Samsung Galaxy S26 / S26+', 2026, [0.6, 1, 2, 3], 24], ['s26u', 'Samsung Galaxy S26 Ultra', 2026, [0.6, 1, 2, 3, 5, 10], 24], ['zf8', 'Samsung Galaxy Z Fold8', 2026, [0.6, 1, 2], 24], ['zf8u', 'Samsung Galaxy Z Fold8 Ultra', 2026, [0.6, 1, 2, 3], 24], ['zl8', 'Samsung Galaxy Z Flip8', 2026, [0.5, 1, 2], 24],
  ],
  Google: [
    ['px9', 'Google Pixel 9', 2024, [0.5, 1, 2], 25], ['px9p', 'Google Pixel 9 Pro / Pro XL', 2024, [0.5, 1, 2, 5], 25], ['px9f', 'Google Pixel 9 Pro Fold', 2024, [0.5, 1, 2, 5], 25],
    ['px10', 'Google Pixel 10', 2025, [0.5, 1, 2, 5], 25], ['px10p', 'Google Pixel 10 Pro / Pro XL', 2025, [0.5, 1, 2, 5], 25], ['px10f', 'Google Pixel 10 Pro Fold', 2025, [0.5, 1, 2, 5], 25],
    ['px11', 'Google Pixel 11', 2026, [0.6, 1, 2, 5], 25], ['px11p', 'Google Pixel 11 Pro / Pro XL', 2026, [0.5, 1, 2, 5, 10], 25], ['px11f', 'Google Pixel 11 Pro Fold', 2026, [0.5, 1, 2, 5], 25],
  ],
  'OnePlus and Oppo': [
    ['op12', 'OnePlus 12', 2024, [0.6, 1, 3], 23], ['op13', 'OnePlus 13', 2025, [0.6, 1, 3], 23], ['op15', 'OnePlus 15', 2025, [0.6, 1, 3.5], 24], ['op16', 'OnePlus 16', 2026, [0.6, 1, 3, 6], 24],
    ['fx8p', 'Oppo Find X8 Pro', 2024, [0.6, 1, 3, 6], 23], ['fx9p', 'Oppo Find X9 Pro', 2025, [0.6, 1, 3], 23], ['fx9u', 'Oppo Find X9 Ultra', 2026, [0.6, 1, 3, 10], 23], ['fx10pm', 'Oppo Find X10 Pro Max', 2026, [0.6, 1, 3], 23],
  ],
  Xiaomi: [
    ['mi14', 'Xiaomi 14', 2024, [0.6, 1, 3.2], 23], ['mi14u', 'Xiaomi 14 Ultra', 2024, [0.5, 1, 3.2, 5], 23], ['mi15', 'Xiaomi 15', 2025, [0.6, 1, 2.6], 23], ['mi15u', 'Xiaomi 15 Ultra', 2025, [0.6, 1, 3, 4.3], 23], ['mi17', 'Xiaomi 17', 2026, [0.7, 1, 2.6], 23], ['mi17u', 'Xiaomi 17 Ultra', 2026, [0.6, 1, 3.2, 4.3], 23], ['mi18pm', 'Xiaomi 18 Pro Max', 2026, [0.7, 1, 3.3], 23],
  ],
  'Other brands': [
    ['vx200p', 'Vivo X200 Pro', 2024, [0.6, 1, 3.7], 23], ['vx300p', 'Vivo X300 Pro', 2025, [0.6, 1, 3.5], 24], ['vx300u', 'Vivo X300 Ultra', 2026, [0.6, 1, 3.5], 24], ['vx500pm', 'Vivo X500 Pro Max', 2026, [0.6, 1, 3.5], 24],
    ['hm7p', 'Honor Magic7 Pro', 2025, [0.5, 1, 3], 24], ['hm8p', 'Honor Magic8 Pro', 2025, [0.5, 1, 3.7], 23], ['hm9pm', 'Honor Magic9 Pro Max', 2026, [0.5, 1, 3.5], 24], ['hp90', 'Huawei Pura 90s Pro Max', 2026, [0.5, 1, 4], 24],
    ['mosig', 'Motorola Signature', 2026, [0.5, 1, 3], 24], ['mosig27', 'Motorola Signature 27', 2026, [0.5, 1, 3], 24], ['mozr25', 'Motorola Razr Ultra (2025)', 2025, [0.5, 1, 2], 24], ['mozr26', 'Motorola Razr Ultra (2026)', 2026, [0.5, 1, 2], 24],
    ['xp1vi', 'Sony Xperia 1 VI', 2024, [0.7, 1, 2, 3.5, 7.1], 24], ['xp1vii', 'Sony Xperia 1 VII', 2025, [0.7, 1, 2, 3.5, 7.1], 24], ['xp1viii', 'Sony Xperia 1 VIII', 2026, [0.7, 1, 2, 2.9], 24], ['np3', 'Nothing Phone (3)', 2025, [0.6, 1, 3], 24],
  ],
};

// What each shot asks for, written for the Canon T3 the lessons use: the mm range, then any special need.
// blur: soft background. fast: frozen movement. slow: long shutter. pan, flash, macro, stars, manual, zoom: as named.
const SHOTS = {
  'l1-p1': ['', '', '', '', '', '', '55 macro', '18', '', '', '18-24', '200-300'],
  'l1-p2': ['18-24', '18-24', '18-24 slow', '18-24', '18-24', '18-24', '', '', '', '55', '150-300', '75-135'],
  'l1-p3': ['18', '55', '55', '75', '55', '35-55', '55', '55', '', '18', '18-24', '200-300'],
  'l2-p4': [' fast', ' slow', '35-55 pan', '35-55 pan', '18', '300 blur', '55 blur', ' manual', ' manual', ' manual', ' manual', ' long'],
  'l2-p5': ['55 blur', '55', '55', '55', '200-300 blur', '55 macro', ' dim', '75-300 fast', '75-300 fast', '75-300 fast', '55 blur', '55 blur'],
  'l2-p6': [' raw', ' raw', ' raw', ' raw', ' raw', ' raw', '18 raw', ' raw', ' raw', ' raw', ' raw', ' manual'],
  'l3-p7': ['35-55', '35-55', '35-55', '35-55', '35-55', '35-55', '35-55', '35-55', ' flash', ' flash', '35-55', '35-55'],
  'l3-p8': ['200-300 blur', '200-300 blur', ' focus', ' slow', ' zoom', ' slow', ' slow', ' long', ' long', ' long', ' long', ' long'],
  'l3-p9': ['18', '55', '55 blur', '55 fast', '24-35', '35', '55', '75-300 fast', ' fast', '', '', '18'],
  'l4-p10': ['55 blur', '55 blur', '55 blur', '55 blur', '75-100 blur', '75-135 fast', '55', '24-35', '55', '75-300', '', '75-135'],
  'l4-p11': ['18', '', '', '', '', '18', '100-300 fast', '35-55', '55 fast', '', ' fast', ''],
  'l4-p12': ['18 slow', '18 long', '18 stars', '55', '35', '55 fast', '55 macro', '300', '55 macro', '18', '18', '55'],
  'l5-p13': ['', '', '18', '18', '55 blur', ' fast', '', '', '', '55 macro', '', ''],
  'l5-p14': ['', '', '55', '', '24-35', '', ' fast', ' slow', ' long', '18', '', ''],
  'l5-p15': ['55 blur', '', '', '18-35', '', '', '55 macro', '', '18', '', '', ''],
};
