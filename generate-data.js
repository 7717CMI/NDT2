const fs = require('fs');

// Years range
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Segment definitions
const segments = {
  "By NDT Technology Type": [
    "Optical Coherence Tomography (OCT)",
    "Laser Shearography",
    "Digital Holography / Interferometry",
    "Terahertz Inspection",
    "Laser-Ultrasound (Optically Generated Ultrasound)"
  ],
  "By Equipment Layer": [
    "Light Sources",
    "Detection & Imaging Modules",
    "Integrated Inspection Systems",
    "Software & Analytics",
    "Inspection Services"
  ],
  "By Application": [
    "Composite Inspection",
    "Adhesive Bond Testing",
    "Coating & Thin Film Measurement",
    "Layered Material Analysis",
    "Additive Manufacturing Quality Control (QC)"
  ],
  "By End-Use Industry": [
    "Aerospace & Defense",
    "Automotive & EV",
    "Energy",
    "Industrial Manufacturing",
    "Electronics & Semiconductor"
  ],
  "By Competitive Category": {
    "Light Source OEMs": {
      children: ["SuperLight Photonics"]
    },
    "Optical NDT System OEMs": {
      children: null // flat item
    },
    "NDT Service Providers (TIC)": {
      children: ["Bureau Veritas", "SGS", "TÜV", "Intertek"]
    },
    "Multi-Technology NDT OEMs": {
      children: ["GE Inspection Technologies", "Olympus", "Baker Hughes"]
    }
  }
};

// Geography hierarchy
const geographyHierarchy = {
  "North America": ["U.S.", "Canada"],
  "Europe": ["U.K.", "Germany", "Italy", "France", "Spain", "Russia", "Rest of Europe"],
  "Asia Pacific": ["China", "India", "Japan", "South Korea", "ASEAN", "Australia", "Rest of Asia Pacific"],
  "Latin America": ["Brazil", "Argentina", "Mexico", "Rest of Latin America"],
  "Middle East & Africa": ["GCC", "South Africa", "Rest of Middle East & Africa"]
};

// Region share of global market (value)
const regionShares = {
  "North America": 0.32,
  "Europe": 0.28,
  "Asia Pacific": 0.24,
  "Latin America": 0.09,
  "Middle East & Africa": 0.07
};

// Country share within region
const countryShares = {
  "North America": { "U.S.": 0.82, "Canada": 0.18 },
  "Europe": { "U.K.": 0.18, "Germany": 0.24, "Italy": 0.12, "France": 0.16, "Spain": 0.10, "Russia": 0.08, "Rest of Europe": 0.12 },
  "Asia Pacific": { "China": 0.30, "India": 0.15, "Japan": 0.22, "South Korea": 0.12, "ASEAN": 0.08, "Australia": 0.07, "Rest of Asia Pacific": 0.06 },
  "Latin America": { "Brazil": 0.42, "Argentina": 0.18, "Mexico": 0.28, "Rest of Latin America": 0.12 },
  "Middle East & Africa": { "GCC": 0.45, "South Africa": 0.25, "Rest of Middle East & Africa": 0.30 }
};

// Base values for segments at global level (2021 starting values in USD Million for value)
const segmentBaseValues = {
  "By NDT Technology Type": {
    "Optical Coherence Tomography (OCT)": 145,
    "Laser Shearography": 118,
    "Digital Holography / Interferometry": 96,
    "Terahertz Inspection": 72,
    "Laser-Ultrasound (Optically Generated Ultrasound)": 54
  },
  "By Equipment Layer": {
    "Light Sources": 108,
    "Detection & Imaging Modules": 132,
    "Integrated Inspection Systems": 98,
    "Software & Analytics": 85,
    "Inspection Services": 62
  },
  "By Application": {
    "Composite Inspection": 138,
    "Adhesive Bond Testing": 105,
    "Coating & Thin Film Measurement": 92,
    "Layered Material Analysis": 78,
    "Additive Manufacturing Quality Control (QC)": 72
  },
  "By End-Use Industry": {
    "Aerospace & Defense": 155,
    "Automotive & EV": 118,
    "Energy": 88,
    "Industrial Manufacturing": 75,
    "Electronics & Semiconductor": 49
  },
  "By Competitive Category": {
    "Light Source OEMs": {
      "SuperLight Photonics": 62
    },
    "Optical NDT System OEMs": 98,
    "NDT Service Providers (TIC)": {
      "Bureau Veritas": 58,
      "SGS": 52,
      "TÜV": 45,
      "Intertek": 38
    },
    "Multi-Technology NDT OEMs": {
      "GE Inspection Technologies": 48,
      "Olympus": 42,
      "Baker Hughes": 36
    }
  }
};

// CAGR rates per segment (annual growth rates, slightly different per segment)
const segmentCAGRs = {
  "By NDT Technology Type": {
    "Optical Coherence Tomography (OCT)": 0.098,
    "Laser Shearography": 0.088,
    "Digital Holography / Interferometry": 0.105,
    "Terahertz Inspection": 0.115,
    "Laser-Ultrasound (Optically Generated Ultrasound)": 0.125
  },
  "By Equipment Layer": {
    "Light Sources": 0.092,
    "Detection & Imaging Modules": 0.095,
    "Integrated Inspection Systems": 0.102,
    "Software & Analytics": 0.118,
    "Inspection Services": 0.108
  },
  "By Application": {
    "Composite Inspection": 0.096,
    "Adhesive Bond Testing": 0.088,
    "Coating & Thin Film Measurement": 0.092,
    "Layered Material Analysis": 0.105,
    "Additive Manufacturing Quality Control (QC)": 0.132
  },
  "By End-Use Industry": {
    "Aerospace & Defense": 0.094,
    "Automotive & EV": 0.112,
    "Energy": 0.098,
    "Industrial Manufacturing": 0.086,
    "Electronics & Semiconductor": 0.128
  },
  "By Competitive Category": {
    "Light Source OEMs": {
      "SuperLight Photonics": 0.108
    },
    "Optical NDT System OEMs": 0.095,
    "NDT Service Providers (TIC)": {
      "Bureau Veritas": 0.088,
      "SGS": 0.092,
      "TÜV": 0.085,
      "Intertek": 0.090
    },
    "Multi-Technology NDT OEMs": {
      "GE Inspection Technologies": 0.096,
      "Olympus": 0.082,
      "Baker Hughes": 0.090
    }
  }
};

// Volume base values (in units/thousands)
const volumeBaseValues = {
  "By NDT Technology Type": {
    "Optical Coherence Tomography (OCT)": 28500,
    "Laser Shearography": 22800,
    "Digital Holography / Interferometry": 18200,
    "Terahertz Inspection": 12400,
    "Laser-Ultrasound (Optically Generated Ultrasound)": 8600
  },
  "By Equipment Layer": {
    "Light Sources": 24200,
    "Detection & Imaging Modules": 19800,
    "Integrated Inspection Systems": 15600,
    "Software & Analytics": 21400,
    "Inspection Services": 9500
  },
  "By Application": {
    "Composite Inspection": 26800,
    "Adhesive Bond Testing": 20100,
    "Coating & Thin Film Measurement": 17500,
    "Layered Material Analysis": 14200,
    "Additive Manufacturing Quality Control (QC)": 11900
  },
  "By End-Use Industry": {
    "Aerospace & Defense": 22400,
    "Automotive & EV": 25600,
    "Energy": 16800,
    "Industrial Manufacturing": 14500,
    "Electronics & Semiconductor": 11200
  },
  "By Competitive Category": {
    "Light Source OEMs": {
      "SuperLight Photonics": 11800
    },
    "Optical NDT System OEMs": 18500,
    "NDT Service Providers (TIC)": {
      "Bureau Veritas": 10200,
      "SGS": 9500,
      "TÜV": 8100,
      "Intertek": 6800
    },
    "Multi-Technology NDT OEMs": {
      "GE Inspection Technologies": 9200,
      "Olympus": 7800,
      "Baker Hughes": 6400
    }
  }
};

// Volume CAGRs (slightly lower than value CAGRs)
const volumeCAGRs = {
  "By NDT Technology Type": {
    "Optical Coherence Tomography (OCT)": 0.082,
    "Laser Shearography": 0.072,
    "Digital Holography / Interferometry": 0.088,
    "Terahertz Inspection": 0.095,
    "Laser-Ultrasound (Optically Generated Ultrasound)": 0.105
  },
  "By Equipment Layer": {
    "Light Sources": 0.076,
    "Detection & Imaging Modules": 0.078,
    "Integrated Inspection Systems": 0.085,
    "Software & Analytics": 0.098,
    "Inspection Services": 0.088
  },
  "By Application": {
    "Composite Inspection": 0.079,
    "Adhesive Bond Testing": 0.072,
    "Coating & Thin Film Measurement": 0.075,
    "Layered Material Analysis": 0.088,
    "Additive Manufacturing Quality Control (QC)": 0.112
  },
  "By End-Use Industry": {
    "Aerospace & Defense": 0.078,
    "Automotive & EV": 0.095,
    "Energy": 0.082,
    "Industrial Manufacturing": 0.070,
    "Electronics & Semiconductor": 0.108
  },
  "By Competitive Category": {
    "Light Source OEMs": {
      "SuperLight Photonics": 0.090
    },
    "Optical NDT System OEMs": 0.079,
    "NDT Service Providers (TIC)": {
      "Bureau Veritas": 0.072,
      "SGS": 0.076,
      "TÜV": 0.069,
      "Intertek": 0.074
    },
    "Multi-Technology NDT OEMs": {
      "GE Inspection Technologies": 0.080,
      "Olympus": 0.066,
      "Baker Hughes": 0.074
    }
  }
};

// Seed-based pseudo-random for reproducible slight variations
function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

let seedCounter = 42;
function nextRandom() {
  seedCounter++;
  return seededRandom(seedCounter);
}

// Generate time series with slight year-over-year variation
function generateTimeSeries(baseValue, cagr, yearsArr) {
  const data = {};
  let currentValue = baseValue;
  for (let i = 0; i < yearsArr.length; i++) {
    // Add slight randomness (±5%) to make data look realistic
    const variation = 1 + (nextRandom() - 0.5) * 0.10;
    if (i === 0) {
      data[yearsArr[i]] = Math.round(currentValue * 10) / 10;
    } else {
      currentValue = currentValue * (1 + cagr) * variation;
      // Ensure monotonic-ish growth (minimum 0.5% growth per year)
      const prevValue = data[yearsArr[i - 1]];
      if (currentValue < prevValue * 1.005) {
        currentValue = prevValue * (1 + cagr * 0.8);
      }
      data[yearsArr[i]] = Math.round(currentValue * 10) / 10;
    }
  }
  return data;
}

// Generate integer time series for volume
function generateVolumeTimeSeries(baseValue, cagr, yearsArr) {
  const data = {};
  let currentValue = baseValue;
  for (let i = 0; i < yearsArr.length; i++) {
    const variation = 1 + (nextRandom() - 0.5) * 0.10;
    if (i === 0) {
      data[yearsArr[i]] = Math.round(currentValue);
    } else {
      currentValue = currentValue * (1 + cagr) * variation;
      const prevValue = data[yearsArr[i - 1]];
      if (currentValue < prevValue * 1.005) {
        currentValue = prevValue * (1 + cagr * 0.8);
      }
      data[yearsArr[i]] = Math.round(currentValue);
    }
  }
  return data;
}

// Build segment data for a geography with given share multiplier
function buildSegmentData(share, baseValues, cagrValues, isVolume) {
  const result = {};

  for (const [segType, itemsOrObj] of Object.entries(baseValues)) {
    const cagrData = cagrValues[segType];

    if (segType === "By Competitive Category") {
      // Hierarchical segment
      result[segType] = {};
      for (const [category, catValue] of Object.entries(itemsOrObj)) {
        const catCagr = cagrData[category];
        if (typeof catValue === 'object' && catValue !== null) {
          // Category with children
          result[segType][category] = {};
          for (const [child, childBase] of Object.entries(catValue)) {
            const childCagr = catCagr[child];
            const base = childBase * share;
            if (isVolume) {
              result[segType][category][child] = generateVolumeTimeSeries(base, childCagr, years);
            } else {
              result[segType][category][child] = generateTimeSeries(base, childCagr, years);
            }
          }
        } else {
          // Flat category item (no children)
          const base = catValue * share;
          if (isVolume) {
            result[segType][category] = generateVolumeTimeSeries(base, catCagr, years);
          } else {
            result[segType][category] = generateTimeSeries(base, catCagr, years);
          }
        }
      }
    } else {
      // Flat segment type
      result[segType] = {};
      for (const [item, baseVal] of Object.entries(itemsOrObj)) {
        const itemCagr = cagrData[item];
        const base = baseVal * share;
        if (isVolume) {
          result[segType][item] = generateVolumeTimeSeries(base, itemCagr, years);
        } else {
          result[segType][item] = generateTimeSeries(base, itemCagr, years);
        }
      }
    }
  }

  return result;
}

function generateDataFile(baseValues, cagrValues, isVolume) {
  const data = {};

  for (const [region, countries] of Object.entries(geographyHierarchy)) {
    const regionShare = regionShares[region];

    // Region-level data
    data[region] = buildSegmentData(regionShare, baseValues, cagrValues, isVolume);

    // Add "By Country" for region
    data[region]["By Country"] = {};
    for (const country of countries) {
      const countryShareInRegion = countryShares[region][country];
      // Sum up a representative segment to get country total
      // Use the first segment type's total as basis
      const firstSegType = Object.keys(baseValues)[0];
      const firstSegItems = baseValues[firstSegType];
      let totalBase = 0;
      for (const val of Object.values(firstSegItems)) {
        totalBase += val;
      }
      const countryBase = totalBase * regionShare * countryShareInRegion;
      if (isVolume) {
        data[region]["By Country"][country] = generateVolumeTimeSeries(countryBase, 0.092, years);
      } else {
        data[region]["By Country"][country] = generateTimeSeries(countryBase, 0.098, years);
      }
    }

    // Country-level data
    for (const country of countries) {
      const countryShareInRegion = countryShares[region][country];
      const countryShare = regionShare * countryShareInRegion;
      data[country] = buildSegmentData(countryShare, baseValues, cagrValues, isVolume);
    }
  }

  return data;
}

// Generate value data
console.log("Generating value.json...");
seedCounter = 42; // Reset seed
const valueData = generateDataFile(segmentBaseValues, segmentCAGRs, false);
fs.writeFileSync('./public/data/value.json', JSON.stringify(valueData, null, 2));
console.log("value.json generated successfully.");

// Generate volume data
console.log("Generating volume.json...");
seedCounter = 1337; // Different seed for volume
const volumeData = generateDataFile(volumeBaseValues, volumeCAGRs, true);
fs.writeFileSync('./public/data/volume.json', JSON.stringify(volumeData, null, 2));
console.log("volume.json generated successfully.");

console.log("Done! Both files generated.");
