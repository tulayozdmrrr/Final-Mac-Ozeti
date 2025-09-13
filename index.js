const macOzeti = (evSahibiTakim, deplasmanTakimi) => {
  const ozet = []; // Periyot özetlerini tutacak dizi
  let evSahibiToplam = 0;
  let deplasmanToplam = 0;

  for (let i = 1; i <= 4; i++) {
    const evSkor = Math.floor(Math.random() * (26 - 12 + 1)) + 12;
    const deplasmanSkor = Math.floor(Math.random() * (26 - 12 + 1)) + 12;

    evSahibiToplam += evSkor;
    deplasmanToplam += deplasmanSkor;

    ozet.push(
      `${i}. Periyot: ${evSahibiTakim} ${evSkor} - ${deplasmanTakimi} ${deplasmanSkor}`
    );
  }

  // Maç sonucu kuralına göre özelleştiriliyor
  if (evSahibiToplam > deplasmanToplam) {
    ozet.push(
      `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kazandı`
    );
  } else if (evSahibiToplam < deplasmanToplam) {
    ozet.push(
      `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kaybetti`
    );
  } else {
    ozet.push(
      `Maç ${evSahibiToplam} - ${deplasmanToplam} ile uzatmalara gitti`
    );
  }

  return ozet;
};
module.exports = macOzeti;
