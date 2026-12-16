# **Technical Specifications**
## Product Specifications {style="margin-bottom: 5px;"}

| Characteristics | [**LSTprecision**](https://constellr.github.io/product-lst/Constellr-product-offer/) |
|------------------------|--------------------------------|
| **Type of images** | Surface Temperature (TIR) Day and Night  <br> Surface Reflectance (VNIR) Day | 
| **Spatial Resolution [^custom-label]** | TIR: 30 m (10 m sharpened) <br> VNIR: 10/20 m | 
| **Swath**   | 17.5 km    | 
| **Maximum AOI size[^2]**   | Fits within 15x15 km bounding box |
| **Standard scene size[^3]**   | 24 km acquisition strip along track |
| **Frequency [^4]**   | Sub-daily   | 
| **Coverage**| Worldwide tasking, up to 1.000.000 km² daily imaging capacity | 
| **Local acquisition time [^5]**  | 01:30 am/pm <br> 10:30 am/pm   |  
| **Acquisition Angle**    | Up to 30° |
| **Temperature accuracy [^6]**  | ≤ 2 K |
| **Spatial accuracy**          | ≤ 15 m (TIR); ≤ 10 m (VNIR) |
| **Data access**           | [API](https://constellr.github.io/product-lst/API-documentation/) or [UI](https://constellr.github.io/product-lst/UI-documentation/) | 
| **Mean Time to Tasking (MTT)**           | Standard: 3 days <br> Priority offer: 24 hours[^7] | 
| **Latency [^8]**     |  Standard: 3 days <br> Priority offer: 24 hours  | 
| **Total request time**     | Sum of (MTT + Revisit Time + Latency) | 
| **Calibration and Validation**           | In-situ data validation following CEOS standards.  Patented cross calibration of HiVE with highly accurate calibrated public missions. <br> [Calibration and Validation](https://constellr.github.io/product-lst/LST-precision-cal-val-procedure/) |

## Detailed Performance Specifications {style="margin-bottom: 5px;"}

<style>
table > thead > tr > th { border-bottom: 2px solid #888; }
tr:has(.sep) td { border-bottom: 1.5px dashed #888; }
</style>

| Characteristics | In-flight Performance |
|------------------------|--------------------------------|
| <span class="sep">***Geometry***</span> | |
| <span class="band-toggle">**MTF at Nyquist [^mtf]**</span> | *In space, along / across track* |
| TIR01 – 8.6 µm | 3 % / 8 % |
| TIR02 – 9.2 µm | 3 % / 8 % |
| TIR03 – 10.6 µm | 2 % / 4 % |
| TIR04 – 11.75 µm | 1.5 % / 3 % |
| VNIR02 – 490 nm | 0 % / 0 % |
| VNIR03 – 560 nm | 0 % / 0 % |
| VNIR04 – 665 nm | 1 % / 2 % |
| VNIR05 – 705 nm | 27 % / 13 % |
| VNIR06 – 740 nm | 24 % / 18 % |
| VNIR07 – 783 nm | 21 % / 20 % |
| VNIR08 – 842 nm | 3 % / 3 % |
| VNIR09 – 865 nm | 16 % / 16 % |
| <span class="band-toggle">**PSF FWHM [^psf]**</span> | *In space, along / across track [pixels]* |
| TIR01 – 8.6 µm | 2.0 / 1.7 |
| TIR02 – 9.2 µm | 2.0 / 1.7 |
| TIR03 – 10.6 µm | 2.2 / 1.9 |
| TIR04 – 11.75 µm | 2.2 / 2.0 |
| VNIR02 – 490 nm | 3.9 / 4.8 |
| VNIR03 – 560 nm | 2.2 / 4.3 |
| VNIR04 – 665 nm | 2.3 / 3.1 |
| VNIR05 – 705 nm | 1.2 / 1.5 |
| VNIR06 – 740 nm | 1.3 / 1.4 |
| VNIR07 – 783 nm | 1.3 / 1.4 |
| VNIR08 – 842 nm | 2.0 / 2.0 |
| VNIR09 – 865 nm | 1.4 / 1.4 |
| <span class="band-toggle">**L1C Geolocation**</span> | *Nadir, sufficient number of GCPs* |
| TIR Absolute accuracy | ≤ 0.5 pixel (15 m) |
| TIR Band-to-band co-registration | ≤ 0.5 pixel (15 m)|
| VNIR Absolute accuracy | ≤ 1 pixel (10 m) |
| VNIR Band-to-band co-registration | ≤ 1 pixel (10 m) |
| <span class="sep">***Level-1 Radiometry***</span> | |
| <span class="band-toggle">**SNR (VNIR) [^snr]**</span> | *SNR @ reference radiance [W/(m²·sr·µm)]* |
| VNIR02 – 490 nm (10 m) | 163 @ 128.0 |
| VNIR03 – 560 nm (10 m) | 135 @ 128.0 |
| VNIR04 – 665 nm (10 m) | 121 @ 108.0 |
| VNIR05 – 705 nm (20 m) | 113 @ 74.5 |
| VNIR06 – 740 nm (20 m) | 108 @ 68.0 |
| VNIR07 – 783 nm (20 m) | 109 @ 67.0 |
| VNIR08 – 842 nm (10 m) | 156 @ 103.0 |
| VNIR09 – 865 nm (20 m) | 87 @ 52.4 |
| <span class="band-toggle">**SNR (TIR) [^snr]**</span> | *@ 300 K, 2-stage TDI* |
| TIR01 – 8.6 µm | 1210 |
| TIR02 – 9.2 µm | 1177 |
| TIR03 – 10.6 µm | 1300 |
| TIR04 – 11.75 µm | 709 |
| <span class="band-toggle">**NEDT (TIR) [^snr]**</span> | *@ 300 K, 2-stage TDI* |
| TIR01 – 8.6 µm | 0.044 K |
| TIR02 – 9.2 µm | 0.049 K |
| TIR03 – 10.6 µm | 0.050 K |
| TIR04 – 11.75 µm | 0.102 K |
| <span class="band-toggle">**Absolute radiometric accuracy**</span> | *Radiance* |
| TIR | ≤ 3 % |
| VNIR | ≤ 10 % |
| <span class="sep">***Level-2 Radiometry***</span> | |
| **Surface reflectance accuracy** | 0.1·SR + 0.01|
| **LST accuracy [^6]** | ≤ 2 K|
| **Temporal stability** | Not applicable; regular cross-calibrations ensure product stability.|




## Coverage by AOI Size {: #coverage-by-aoi-size }

AOIs are cropped to what the satellite actually acquires, so the larger an AOI, the more likely its edges fall outside a single acquisition's footprint. Expected coverage is predicted from the AOI's longest bounding box side:

| AOI longest side | Expected coverage |
|------------------------|--------------------------------|
| Up to 5 km   | 100% |
| Up to 10 km  | 95% |
| Up to 15 km (maximum) | 90% |

The End User Platform shows this expected coverage, and a cut-off warning when it's below 100%, while you draw or resize an AOI — see [UI documentation](https://constellr.github.io/product-lst/UI-documentation/#aoi-library).




<!-- 
## Capability Statement
This document is intented to always provide you the latest version of our capability statement. Download [here](https://constdataext.blob.core.windows.net/constellr-public/Capability_Statement/Capability_statement_constellr_PUBLIC.pdf).   -->

**Footnotes**
<br> 
[^custom-label]: Defined as resampled pixel size of Land Surface Temperature and Reflectance products.

[^2]: For standard orders adhering to MTT and latency SLAs.

[^3]: For standard orders. Max AOI coverage is ensured within the delivered strip.

[^4]: Mean geometric revisit time, defined as the mean time between observation opportunities over a period of 3 months, combining day and night passes of all HiVE satellites with off-nadir pointing up to 30°. Actual acquisition frequency also depends on cloud cover and tasking load.  

[^5]: Defined as solar local time, which is time based on the Sun’s actual position in the sky at your location, without considering time zones or daylight saving shifts.  

[^6]: Defined as absolute temperature error. Value defined at Mid-Latitude Summer atmosphere, ground temperature of 295 K, ground cover with emissivity 0.98. High atmospheric water vapour may lead to local deviations in temperature accuracy.   

[^7]: Available for orders placed Monday to Friday, 9.00 am until 4.00 pm Central European Time.

[^8]: Defined as the time between image acquisition by a satellite and delivery of LST data corresponding to the acquisition. 2σ (95%) over 1000 deliveries.​
​
[^mtf]: At L1A; TIR at native GSD (28.9 m); VNIR after binning.
[^psf]: At L1A; TIR at native GSD (28.9 m); VNIR after binning.
[^snr]: At L1A; after TDI (TIR) and pixel binning (VNIR).