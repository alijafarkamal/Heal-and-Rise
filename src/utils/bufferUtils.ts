/**
 * Utility functions for handling ArrayBuffer and ArrayBufferLike conversions
 * Fixes TS2345 errors when working with Uint8Array constructors
 */

/**
 * Safely converts ArrayBufferLike to ArrayBuffer for Uint8Array usage
 * This fixes TypeScript errors when data might be SharedArrayBuffer or other ArrayBufferLike types
 */
export function safeArrayBufferConversion(data: ArrayBufferLike): ArrayBuffer {
  // Runtime check: if it's already an ArrayBuffer, return as-is
  if (data instanceof ArrayBuffer) {
    return data;
  }
  
  // If it's a SharedArrayBuffer or other ArrayBufferLike, convert to ArrayBuffer
  if (typeof SharedArrayBuffer !== 'undefined' && data instanceof SharedArrayBuffer) {
    // Create a new ArrayBuffer and copy the data
    const buffer = new ArrayBuffer(data.byteLength);
    const view = new Uint8Array(buffer);
    const sourceView = new Uint8Array(data);
    view.set(sourceView);
    return buffer;
  }
  
  // For other ArrayBufferLike types, create a copy as ArrayBuffer
  const buffer = new ArrayBuffer(data.byteLength);
  const view = new Uint8Array(buffer);
  const sourceView = new Uint8Array(data, 0, data.byteLength);
  view.set(sourceView);
  return buffer;
}

/**
 * Creates a Uint8Array safely from ArrayBufferLike data
 * Prevents TS2345 errors by ensuring proper type conversion
 */
export function createUint8ArraySafely(data: ArrayBufferLike, byteOffset?: number, length?: number): Uint8Array {
  const buffer = safeArrayBufferConversion(data);
  return new Uint8Array(buffer, byteOffset, length);
}

/**
 * Alternative approach using type assertion for simpler cases
 * Use this when you're confident the data is actually an ArrayBuffer at runtime
 */
export function createUint8ArrayWithAssertion(data: ArrayBufferLike): Uint8Array {
  // Convert ArrayBufferLike to ArrayBuffer safely for Uint8Array usage
  const buffer = data as ArrayBuffer;
  return new Uint8Array(buffer);
}

/**
 * Example usage patterns to fix common TypeScript errors:
 * 
 * // Instead of this (causes TS2345):
 * // const buffer = new Uint8Array(someArrayBufferLikeData);
 * 
 * // Use this:
 * const buffer = createUint8ArraySafely(someArrayBufferLikeData);
 * 
 * // Or for simple cases:
 * const buffer = new Uint8Array(data as ArrayBuffer);
 * 
 * // Or with runtime safety:
 * const buffer = safeArrayBufferConversion(data);
 * const uint8Array = new Uint8Array(buffer);
 */
