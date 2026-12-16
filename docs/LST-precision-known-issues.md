# Known Issues – LST Product

## 1. Saturated LST values over cold cloud tops

**Description**
Over very cold cloud tops, the Land Surface Temperature (LST) product can contain areas where all pixels have the same constant value. In the image these areas look like a flat, uniform block of colour with no texture. They can cover a whole scene, for example in a fully overcast acquisition, or appear only over single clouds within an otherwise valid scene.

![Two panels of the same partly cloudy acquisition: LST product with uniform saturated areas, and VNIR RGB image showing the clouds](https://public-data-213979744349.s3.eu-central-1.amazonaws.com/PUG/lstprecision_non_issues/lst_saturated_cold_clouds.png){ width=70% }

*Figure 1: Partly cloudy acquisition. (a) LST product: large areas show a single uniform value (purple), with no texture. (b) VNIR RGB image: the uniform areas in the LST match the cloud-covered parts of the scene.*

**Cause**  
    The LST retrieval algorithm is designed and validated for land surface temperatures. Over cold cloud tops, the retrieval is pushed outside its valid range, and the output saturates at its lower limit instead of giving a physically meaningful value.

**Impact**    
    - These pixel values are not valid surface or cloud-top temperatures and must not be used quantitatively.  
    - Statistics such as scene means, histograms or time-series aggregates will be biased if these pixels are included.    
    - The affected pixels are cloudy, so no valid land surface information is lost because of this issue.  

**Detection and handling**  
Before any analysis or visualisation, apply the cloud mask delivered with the product and exclude all pixels flagged as cloudy. In addition, exclude pixels at the constant lower-limit value, since the cloud mask may not flag every affected pixel. Scenes with 100% cloud coverage contain no usable LST information.

**Status**  
Known limitation of the current LST algorithm. Products are still delivered because the cloud mask identifies the affected areas reliably.

---

## 2. Surface structures visible in LST over cloud-covered areas

**Description**  
In cloud-covered areas, the LST product can show patterns that look like ground features, such as rivers, lakes or land cover boundaries, as if the surface were visible through the clouds. These structures are artifacts. The measured thermal signal contains no information from the ground below the clouds.

![Three panels of the same nearly fully cloudy acquisition: LST product showing surface-like structures, TIR01 radiance without these structures, and VNIR RGB image showing the cloud cover](https://public-data-213979744349.s3.eu-central-1.amazonaws.com/PUG/lstprecision_non_issues/lst_emissivity_artifact.png){ width=70% }

*Figure 2: Nearly fully cloudy acquisition. (a) LST product: surface features such as linear structures and land cover boundaries appear in the image. (b) Radiance measured in the TIR01 band: these surface features are not visible. (c) VNIR RGB image: the scene is almost entirely covered by clouds.*

**Cause**  
The artifact comes from the way surface emissivity is derived for the LST calculation. The emissivity carries surface-related structures, and these are imprinted on the LST result even where clouds block the view of the surface. The measured TIR01 radiance (Figure 2b) does not show these structures, and the VNIR image (Figure 2c) confirms the cloud cover.

**Impact**  
    - In cloudy areas, LST patterns that look like surface features are not real and do not represent ground temperatures.    
    - Because the artifacts look plausible, they can easily be mistaken for valid surface information, especially in thin or uniform cloud cover.    
    - Spatial analyses such as hot-spot detection, feature comparison or gradients across surface boundaries can give wrong results if cloudy pixels are included.    

**Detection and handling**  
The affected areas can be identified with the cloud mask delivered with the product. For pixels flagged as cloudy, do not use the LST values or the spatial structures in the LST band. Always apply the cloud mask before analysing or interpreting LST data. Note that the cloud mask may not detect every cloud; treat surface-like patterns in otherwise cloudy areas with caution.

**Status**  
Known limitation of the current LST processing.
