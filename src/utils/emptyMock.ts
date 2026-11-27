// Mock for optional peer dependency hls.js in @react-three/drei
export const Events = {
  MANIFEST_PARSED: 'manifestParsed',
};

export default class HlsMock {
  static isSupported() {
    return false;
  }
  static Events = Events;
}
