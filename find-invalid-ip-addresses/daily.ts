function findFarmland(land: number[][]): number[][] {
    const startColor = 2;
    let currentMaxlandColor = startColor;
    const m = land.length;
    const n = land[0].length;
    const landFarmToCorners = [];
    for (let height = 0; height < m; height += 1) {
        let currentLandCorner = null;
        for (let width = 0; width < n; width += 1) {
            const val = land[height][width];
            if (val === 1) {
            	if (currentLandCorner != null) {
            		if (width === (n -1)) {
            			currentLandCorner[3] = width;
            		}
            		continue;
            	}
            	else {
                    if (height > 0) {
                        let valFromTop = land[height - 1][width];
                        if (valFromTop > 1) {
                            land[height][width] = valFromTop;
                            currentLandCorner = landFarmToCorners[valFromTop-startColor-1];
                            currentLandCorner[2] = height;
                            width = currentLandCorner[3] + 1;
                            currentLandCorner = null;
                            continue;
                        }
                    }
                    const currentLandColor = land[height][width] = currentMaxlandColor += 1;
                    currentLandCorner = [height, width, height, width];
                    landFarmToCorners[currentLandColor-startColor-1] = currentLandCorner;
            	}
            }
            else if (currentLandCorner != null) {
                currentLandCorner[3] = width - 1;
                currentLandCorner = null;
            }
        }
    }
    return landFarmToCorners;
};
