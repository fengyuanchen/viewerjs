import { getMaxZoomRatio } from '../../src/js/utilities';

describe('utilities', () => {
  describe('getMaxZoomRatio', () => {
    it('should return the ratio with the largest absolute value', () => {
      // Pair ratios: (1, 2) = 0.1, (1, 3) = 0.5, (2, 3) = 0.9
      const pointers = {
        1: {
          startX: 0, startY: 0, endX: 0, endY: 0,
        },
        2: {
          startX: 100, startY: 0, endX: 110, endY: 0,
        },
        3: {
          startX: 200, startY: 0, endX: 300, endY: 0,
        },
      };

      expect(getMaxZoomRatio(pointers)).to.equal(0.9);
    });

    it('should return the negative ratio with the largest absolute value', () => {
      // Pair ratios: (1, 2) = -0.1, (1, 3) = -0.5, (2, 3) = -0.9
      const pointers = {
        1: {
          startX: 0, startY: 0, endX: 0, endY: 0,
        },
        2: {
          startX: 100, startY: 0, endX: 90, endY: 0,
        },
        3: {
          startX: 200, startY: 0, endX: 100, endY: 0,
        },
      };

      expect(getMaxZoomRatio(pointers)).to.equal(-0.9);
    });

    it('should return the only ratio for two pointers', () => {
      const pointers = {
        1: {
          startX: 0, startY: 0, endX: 0, endY: 0,
        },
        2: {
          startX: 100, startY: 0, endX: 110, endY: 0,
        },
      };

      expect(getMaxZoomRatio(pointers)).to.equal(0.1);
    });
  });
});
