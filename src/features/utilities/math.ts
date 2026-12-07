// Unit scales relative to a category base; affine offsets and reciprocal fuel economy are explicit.
export type Unit=readonly [label:string,scale:number,offset?:number,reciprocal?:boolean];
export const units:Record<string,readonly Unit[]>={
 "Length / distance": [
  [
   "Meter (m)",
   1
  ],
  [
   "Kilometer (km)",
   1000
  ],
  [
   "Centimeter (cm)",
   0.01
  ],
  [
   "Millimeter (mm)",
   0.001
  ],
  [
   "Micrometer (µm)",
   0.000001
  ],
  [
   "Nanometer (nm)",
   1e-9
  ],
  [
   "Inch (in)",
   0.0254
  ],
  [
   "Foot (ft)",
   0.3048
  ],
  [
   "Yard (yd)",
   0.9144
  ],
  [
   "Mile (mi)",
   1609.344
  ],
  [
   "Nautical mile (nmi)",
   1852
  ],
  [
   "Fathom",
   1.8288
  ],
  [
   "Astronomical unit (au)",
   149597870700
  ],
  [
   "Light-year (ly)",
   9460730472580800
  ]
 ],
 "Area": [
  [
   "Square meter (m²)",
   1
  ],
  [
   "Square kilometer (km²)",
   1000000
  ],
  [
   "Square centimeter (cm²)",
   0.0001
  ],
  [
   "Square millimeter (mm²)",
   0.000001
  ],
  [
   "Hectare (ha)",
   10000
  ],
  [
   "Are (a)",
   100
  ],
  [
   "Acre",
   4046.8564224
  ],
  [
   "Square inch (in²)",
   0.00064516
  ],
  [
   "Square foot (ft²)",
   0.09290304
  ],
  [
   "Square yard (yd²)",
   0.83612736
  ],
  [
   "Square mile (mi²)",
   2589988.110336
  ]
 ],
 "Mass": [
  [
   "Kilogram (kg)",
   1
  ],
  [
   "Gram (g)",
   0.001
  ],
  [
   "Milligram (mg)",
   0.000001
  ],
  [
   "Microgram (µg)",
   1e-9
  ],
  [
   "Metric tonne (t)",
   1000
  ],
  [
   "Pound (lb)",
   0.45359237
  ],
  [
   "Ounce (oz)",
   0.028349523125
  ],
  [
   "Stone (st)",
   6.35029318
  ],
  [
   "US short ton",
   907.18474
  ],
  [
   "UK long ton",
   1016.0469088
  ],
  [
   "Carat (ct)",
   0.0002
  ],
  [
   "Troy ounce",
   0.0311034768
  ],
  [
   "Grain (gr)",
   0.00006479891
  ]
 ],
 "Volume / cooking": [
  [
   "Liter (L)",
   1
  ],
  [
   "Milliliter (mL)",
   0.001
  ],
  [
   "Centiliter (cL)",
   0.01
  ],
  [
   "Deciliter (dL)",
   0.1
  ],
  [
   "Cubic meter (m³)",
   1000
  ],
  [
   "Cubic centimeter (cm³)",
   0.001
  ],
  [
   "Cubic inch (in³)",
   0.016387064
  ],
  [
   "Cubic foot (ft³)",
   28.316846592
  ],
  [
   "Cubic yard (yd³)",
   764.554857984
  ],
  [
   "US gallon",
   3.785411784
  ],
  [
   "US quart",
   0.946352946
  ],
  [
   "US pint",
   0.473176473
  ],
  [
   "US cup",
   0.2365882365
  ],
  [
   "US fluid ounce",
   0.0295735295625
  ],
  [
   "US tablespoon",
   0.01478676478125
  ],
  [
   "US teaspoon",
   0.00492892159375
  ],
  [
   "Imperial gallon",
   4.54609
  ],
  [
   "Imperial quart",
   1.1365225
  ],
  [
   "Imperial pint",
   0.56826125
  ],
  [
   "Imperial fluid ounce",
   0.0284130625
  ],
  [
   "Metric cup (250 mL)",
   0.25
  ],
  [
   "Metric tablespoon (15 mL)",
   0.015
  ],
  [
   "Metric teaspoon (5 mL)",
   0.005
  ],
  [
   "Australian tablespoon (20 mL)",
   0.02
  ]
 ],
 "Temperature": [
  [
   "Celsius (°C)",
   1,
   273.15
  ],
  [
   "Fahrenheit (°F)",
   0.5555555555555556,
   255.3722222222222
  ],
  [
   "Kelvin (K)",
   1,
   0
  ],
  [
   "Rankine (°R)",
   0.5555555555555556,
   0
  ]
 ],
 "Speed": [
  [
   "Meter/second (m/s)",
   1
  ],
  [
   "Kilometer/hour (km/h)",
   0.2777777777777778
  ],
  [
   "Mile/hour (mph)",
   0.44704
  ],
  [
   "Knot (kn)",
   0.5144444444444445
  ],
  [
   "Foot/second (ft/s)",
   0.3048
  ],
  [
   "Centimeter/second",
   0.01
  ]
 ],
 "Time": [
  [
   "Second (s)",
   1
  ],
  [
   "Millisecond (ms)",
   0.001
  ],
  [
   "Microsecond (µs)",
   0.000001
  ],
  [
   "Nanosecond (ns)",
   1e-9
  ],
  [
   "Minute (min)",
   60
  ],
  [
   "Hour (h)",
   3600
  ],
  [
   "Day (24 h)",
   86400
  ],
  [
   "Week (7 days)",
   604800
  ],
  [
   "Julian year (365.25 d)",
   31557600
  ]
 ],
 "Frequency": [
  [
   "Hertz (Hz)",
   1
  ],
  [
   "Kilohertz (kHz)",
   1000
  ],
  [
   "Megahertz (MHz)",
   1000000
  ],
  [
   "Gigahertz (GHz)",
   1000000000
  ],
  [
   "Terahertz (THz)",
   1000000000000
  ],
  [
   "Cycles/minute",
   0.016666666666666666
  ]
 ],
 "Pressure": [
  [
   "Pascal (Pa)",
   1
  ],
  [
   "Hectopascal (hPa)",
   100
  ],
  [
   "Kilopascal (kPa)",
   1000
  ],
  [
   "Megapascal (MPa)",
   1000000
  ],
  [
   "Bar",
   100000
  ],
  [
   "Millibar",
   100
  ],
  [
   "Standard atmosphere (atm)",
   101325
  ],
  [
   "Torr",
   133.32236842105263
  ],
  [
   "Pound/square inch (psi)",
   6894.757293168
  ],
  [
   "Kilogram-force/cm²",
   98066.5
  ]
 ],
 "Force": [
  [
   "Newton (N)",
   1
  ],
  [
   "Kilonewton (kN)",
   1000
  ],
  [
   "Dyne (dyn)",
   0.00001
  ],
  [
   "Pound-force (lbf)",
   4.4482216152605
  ],
  [
   "Kilogram-force (kgf)",
   9.80665
  ]
 ],
 "Torque": [
  [
   "Newton-meter (N·m)",
   1
  ],
  [
   "Newton-centimeter (N·cm)",
   0.01
  ],
  [
   "Pound-force foot (lbf·ft)",
   1.3558179483314
  ],
  [
   "Pound-force inch (lbf·in)",
   0.11298482902762
  ],
  [
   "Kilogram-force meter (kgf·m)",
   9.80665
  ]
 ],
 "Energy / work": [
  [
   "Joule (J)",
   1
  ],
  [
   "Kilojoule (kJ)",
   1000
  ],
  [
   "Megajoule (MJ)",
   1000000
  ],
  [
   "Watt-hour (Wh)",
   3600
  ],
  [
   "Kilowatt-hour (kWh)",
   3600000
  ],
  [
   "Thermochemical calorie (cal)",
   4.184
  ],
  [
   "Food calorie (kcal)",
   4184
  ],
  [
   "BTU (IT)",
   1055.05585262
  ],
  [
   "Electronvolt (eV)",
   1.602176634e-19
  ],
  [
   "Foot-pound force",
   1.3558179483314
  ]
 ],
 "Power": [
  [
   "Watt (W)",
   1
  ],
  [
   "Milliwatt (mW)",
   0.001
  ],
  [
   "Kilowatt (kW)",
   1000
  ],
  [
   "Megawatt (MW)",
   1000000
  ],
  [
   "Mechanical horsepower (hp)",
   745.69987158227
  ],
  [
   "Metric horsepower (PS)",
   735.49875
  ],
  [
   "BTU (IT)/hour",
   0.2930710701722222
  ]
 ],
 "Electric potential": [
  [
   "Volt (V)",
   1
  ],
  [
   "Millivolt (mV)",
   0.001
  ],
  [
   "Microvolt (µV)",
   0.000001
  ],
  [
   "Kilovolt (kV)",
   1000
  ],
  [
   "Megavolt (MV)",
   1000000
  ]
 ],
 "Electric current": [
  [
   "Ampere (A)",
   1
  ],
  [
   "Milliampere (mA)",
   0.001
  ],
  [
   "Microampere (µA)",
   0.000001
  ],
  [
   "Kiloampere (kA)",
   1000
  ]
 ],
 "Electrical resistance": [
  [
   "Ohm (Ω)",
   1
  ],
  [
   "Milliohm (mΩ)",
   0.001
  ],
  [
   "Kilohm (kΩ)",
   1000
  ],
  [
   "Megohm (MΩ)",
   1000000
  ],
  [
   "Gigohm (GΩ)",
   1000000000
  ]
 ],
 "Electric charge": [
  [
   "Coulomb (C)",
   1
  ],
  [
   "Millicoulomb (mC)",
   0.001
  ],
  [
   "Microcoulomb (µC)",
   0.000001
  ],
  [
   "Ampere-hour (Ah)",
   3600
  ],
  [
   "Milliampere-hour (mAh)",
   3.6
  ]
 ],
 "Capacitance": [
  [
   "Farad (F)",
   1
  ],
  [
   "Millifarad (mF)",
   0.001
  ],
  [
   "Microfarad (µF)",
   0.000001
  ],
  [
   "Nanofarad (nF)",
   1e-9
  ],
  [
   "Picofarad (pF)",
   1e-12
  ]
 ],
 "Inductance": [
  [
   "Henry (H)",
   1
  ],
  [
   "Millihenry (mH)",
   0.001
  ],
  [
   "Microhenry (µH)",
   0.000001
  ],
  [
   "Nanohenry (nH)",
   1e-9
  ]
 ],
 "Angle": [
  [
   "Degree (°)",
   1
  ],
  [
   "Radian (rad)",
   57.29577951308232
  ],
  [
   "Gradian (gon)",
   0.9
  ],
  [
   "Turn",
   360
  ],
  [
   "Arcminute",
   0.016666666666666666
  ],
  [
   "Arcsecond",
   0.0002777777777777778
  ]
 ],
 "Digital storage": [
  [
   "Byte (B)",
   1
  ],
  [
   "Bit (b)",
   0.125
  ],
  [
   "Kilobyte (KB)",
   1000
  ],
  [
   "Megabyte (MB)",
   1000000
  ],
  [
   "Gigabyte (GB)",
   1000000000
  ],
  [
   "Terabyte (TB)",
   1000000000000
  ],
  [
   "Petabyte (PB)",
   1000000000000000
  ],
  [
   "Kibibyte (KiB)",
   1024
  ],
  [
   "Mebibyte (MiB)",
   1048576
  ],
  [
   "Gibibyte (GiB)",
   1073741824
  ],
  [
   "Tebibyte (TiB)",
   1099511627776
  ],
  [
   "Pebibyte (PiB)",
   1125899906842624
  ]
 ],
 "Data rate": [
  [
   "Bit/second (bps)",
   1
  ],
  [
   "Kilobit/second (kbps)",
   1000
  ],
  [
   "Megabit/second (Mbps)",
   1000000
  ],
  [
   "Gigabit/second (Gbps)",
   1000000000
  ],
  [
   "Terabit/second (Tbps)",
   1000000000000
  ],
  [
   "Byte/second (B/s)",
   8
  ],
  [
   "Megabyte/second (MB/s)",
   8000000
  ],
  [
   "Mebibyte/second (MiB/s)",
   8388608
  ]
 ],
 "Fuel consumption": [
  [
   "Liter/100 km (L/100 km)",
   1,
   0,
   false
  ],
  [
   "Kilometer/liter (km/L)",
   100,
   0,
   true
  ],
  [
   "Miles/US gallon (mpg)",
   235.2145833333333,
   0,
   true
  ],
  [
   "Miles/imperial gallon (mpg)",
   282.48093633182214,
   0,
   true
  ]
 ],
 "Density": [
  [
   "Kilogram/m³ (kg/m³)",
   1
  ],
  [
   "Gram/cm³ (g/cm³)",
   1000
  ],
  [
   "Gram/L (g/L)",
   1
  ],
  [
   "Kilogram/L (kg/L)",
   1000
  ],
  [
   "Pound/ft³ (lb/ft³)",
   16.01846337396014
  ]
 ],
 "Acceleration": [
  [
   "Meter/s² (m/s²)",
   1
  ],
  [
   "Foot/s² (ft/s²)",
   0.3048
  ],
  [
   "Standard gravity (g₀)",
   9.80665
  ],
  [
   "Gal (cm/s²)",
   0.01
  ]
 ],
 "Flow rate": [
  [
   "Liter/second (L/s)",
   1
  ],
  [
   "Liter/minute (L/min)",
   0.016666666666666666
  ],
  [
   "Liter/hour (L/h)",
   0.0002777777777777778
  ],
  [
   "Cubic meter/second (m³/s)",
   1000
  ],
  [
   "Cubic meter/hour (m³/h)",
   0.2777777777777778
  ],
  [
   "US gallon/minute (gpm)",
   0.06309019639999999
  ],
  [
   "Imperial gallon/minute",
   0.07576816666666668
  ]
 ],
 "Illuminance": [
  [
   "Lux (lx)",
   1
  ],
  [
   "Foot-candle (fc)",
   10.763910416709722
  ],
  [
   "Phot (ph)",
   10000
  ]
 ],
 "Radioactivity": [
  [
   "Becquerel (Bq)",
   1
  ],
  [
   "Kilobecquerel (kBq)",
   1000
  ],
  [
   "Megabecquerel (MBq)",
   1000000
  ],
  [
   "Curie (Ci)",
   37000000000
  ],
  [
   "Millicurie (mCi)",
   37000000
  ]
 ],
 "Absorbed radiation dose": [
  [
   "Gray (Gy)",
   1
  ],
  [
   "Milligray (mGy)",
   0.001
  ],
  [
   "Microgray (µGy)",
   0.000001
  ],
  [
   "Rad",
   0.01
  ]
 ],
 "Equivalent radiation dose": [
  [
   "Sievert (Sv)",
   1
  ],
  [
   "Millisievert (mSv)",
   0.001
  ],
  [
   "Microsievert (µSv)",
   0.000001
  ],
  [
   "Rem",
   0.01
  ]
 ],
 "Amount of substance": [
  [
   "Mole (mol)",
   1
  ],
  [
   "Millimole (mmol)",
   0.001
  ],
  [
   "Micromole (µmol)",
   0.000001
  ],
  [
   "Kilomole (kmol)",
   1000
  ]
 ],
 "Concentration (mass/volume)": [
  [
   "Gram/liter (g/L)",
   1
  ],
  [
   "Milligram/liter (mg/L)",
   0.001
  ],
  [
   "Microgram/liter (µg/L)",
   0.000001
  ],
  [
   "Milligram/deciliter (mg/dL)",
   0.01
  ],
  [
   "Gram/deciliter (g/dL)",
   10
  ]
 ]
};
export function convert(value:number,from:Unit,to:Unit,category:string):number{
 if(!Number.isFinite(value))throw Error("Enter a finite number.");
 if(category==="Fuel consumption"&&value<=0)throw Error("Enter a positive fuel consumption value.");
 const base=from[3]?from[1]/value:value*from[1]+(from[2]??0);
 if(category==="Temperature"&&base< -1e-10)throw Error("Temperature is below absolute zero.");
 const result=to[3]?to[1]/base:(base-(to[2]??0))/to[1];
 if(!Number.isFinite(result))throw Error("Result is outside the supported range.");
 return Object.is(result,-0)?0:result;
}
export function calculate(expression:string):number{
 const source=expression.replace(/\s/g,"").replaceAll("×","*").replaceAll("÷","/").replaceAll("−","-");
 if(!source||source.length>256)throw Error("Enter an expression of up to 256 characters.");
 let i=0;
 function sum():number{let n=product();while(source[i]==="+"||source[i]==="-"){const op=source[i++],r=product();n=op==="+"?n+r:n-r}return n}
 function product():number{let n=unary();while(source[i]==="*"||source[i]==="/"){const op=source[i++],r=unary();if(op==="/"&&r===0)throw Error("Cannot divide by zero.");n=op==="*"?n*r:n/r}return n}
 function unary():number{if(source[i]==="+"){i++;return unary()}if(source[i]==="-"){i++;return -unary()}return atom()}
 function atom():number{let n;if(source[i]==="("){i++;n=sum();if(source[i++]!==")")throw Error("Missing closing parenthesis.")}else{const m=source.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);if(!m)throw Error("Invalid expression.");i+=m[0].length;n=Number(m[0])}if(source[i]==="%"){i++;n/=100}return n}
 const result=sum();if(i!==source.length||!Number.isFinite(result))throw Error("Invalid expression or result out of range.");return Object.is(result,-0)?0:result;
}
export function formatNumber(n:number){return Number(n.toPrecision(12)).toString()}
