/**
 * Menghitung jarak nyata antara dua koordinat GPS menggunakan Rumus Haversine.
 * Hasil dikembalikan dalam satuan meter.
 * 
 * @param lat1 Latitude titik pertama (misal: Guru)
 * @param lon1 Longitude titik pertama (misal: Guru)
 * @param lat2 Latitude titik kedua (misal: Siswa)
 * @param lon2 Longitude titik kedua (misal: Siswa)
 * @returns Jarak dalam meter
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371000; // Radius Bumi dalam meter
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Hasil dalam meter

  return Math.round(distance);
};

/**
 * Memvalidasi apakah siswa berada di dalam radius presensi yang ditentukan.
 * 
 * @param teacherLat Latitude HP Guru
 * @param teacherLon Longitude HP Guru
 * @param studentLat Latitude HP Siswa
 * @param studentLon Longitude HP Siswa
 * @param radiusLimit Radius batas dalam meter (default: 15 meter)
 * @returns Object berisi status kecocokan dan jarak nyata
 */
export const validateGPSProximity = (
  teacherLat: number,
  teacherLon: number,
  studentLat: number,
  studentLon: number,
  radiusLimit: number = 15
): { isWithinRange: boolean; distanceInMeters: number } => {
  const distance = calculateDistance(teacherLat, teacherLon, studentLat, studentLon);
  return {
    isWithinRange: distance <= radiusLimit,
    distanceInMeters: distance,
  };
};
