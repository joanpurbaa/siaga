// Huruf peta (.pbf) dan peta (.pmtiles) dibundel sebagai aset.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push('pmtiles', 'pbf');

module.exports = config;
