"use client";

import { useState, useEffect, useCallback } from "react";
import PWAInstaller from "@/components/PWAInstaller";

interface BingoNumber {
  value: number;
  position: number;
}

export default function MentalBingo() {
  const [numbers, setNumbers] = useState<BingoNumber[]>([]);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);

  // Fungsi untuk menghasilkan angka random 1-99
  const generateRandomNumber = (excludeNumbers: number[] = []): number => {
    let randomNum;
    do {
      randomNum = Math.floor(Math.random() * 99) + 1;
    } while (excludeNumbers.includes(randomNum));
    return randomNum;
  };

  // Fungsi untuk mendapatkan angka yang digit sumnya = 10
  const getNumberWithDigitSum10 = (excludeNumbers: number[] = []): number => {
    const validNumbers = [];
    for (let i = 19; i <= 99; i++) {
      const digitSum = Math.floor(i / 10) + (i % 10);
      if (digitSum === 10 && !excludeNumbers.includes(i)) {
        validNumbers.push(i);
      }
    }
    // Jika tidak ada angka valid yang tersedia, fallback ke angka random
    if (validNumbers.length === 0) {
      return generateRandomNumber(excludeNumbers);
    }
    return validNumbers[Math.floor(Math.random() * validNumbers.length)];
  };

  // Fungsi untuk inisialisasi grid dengan 18 angka random
  const initializeGrid = useCallback(() => {
    const newNumbers: BingoNumber[] = [];
    const usedNumbers: number[] = [];

    for (let i = 0; i < 18; i++) {
      const newValue = generateRandomNumber(usedNumbers);
      newNumbers.push({
        value: newValue,
        position: i,
      });
      usedNumbers.push(newValue);
    }
    setNumbers(newNumbers);
  }, []);

  // Fungsi shuffle dengan aturan khusus
  const shuffleNumbers = () => {
    if (selectedNumber === null) return;

    const selectedPosition = numbers.findIndex(
      (num) => num.value === selectedNumber
    );
    if (selectedPosition === -1) return;

    const newNumbers = [...numbers];
    const usedNumbers = [selectedNumber]; // Mulai dengan angka yang dipilih

    // Shuffle semua angka kecuali yang dipilih
    for (let i = 0; i < newNumbers.length; i++) {
      if (i === selectedPosition) {
        // Angka yang dipilih tetap
        continue;
      } else if (i === selectedPosition - 3) {
        // Angka di atas (3 posisi sebelumnya dalam grid 3 kolom) harus digit sum = 10
        const newValue = getNumberWithDigitSum10(usedNumbers);
        newNumbers[i] = {
          value: newValue,
          position: i,
        };
        usedNumbers.push(newValue);
      } else {
        // Angka lainnya random normal
        const newValue = generateRandomNumber(usedNumbers);
        newNumbers[i] = {
          value: newValue,
          position: i,
        };
        usedNumbers.push(newValue);
      }
    }

    setNumbers(newNumbers);
  };

  // Handle pemilihan angka
  const handleNumberSelect = (number: number) => {
    setSelectedNumber(selectedNumber === number ? null : number);
  };

  // Inisialisasi grid saat component mount
  useEffect(() => {
    initializeGrid();
  }, [initializeGrid]);

  return (
    <>
      <PWAInstaller />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <h1 className="bg-clip-text p-4 text-transparent bg-gradient-to-r from-indigo-500 to-teal-500 text-5xl font-black">
        Bingo
      </h1>

      {/* Grid Container */}
      <div className="bg-white rounded-2xl shadow-xl p-10 mb-8 max-w-md">
        {/* Bingo Grid - 3 kolom × 6 baris */}
        <div className="grid grid-cols-3 gap-5 mb-6">
          {numbers.map((number, index) => (
            <button
              key={index}
              onClick={() => handleNumberSelect(number.value)}
              className={`
                w-18 h-18 rounded-full font-bold text-lg transition-all duration-200 transform hover:scale-105
                ${
                  selectedNumber === number.value
                    ? "bg-orange-500 text-white shadow-lg scale-105"
                    : "bg-blue-500 text-white hover:bg-blue-600"
                }
              `}
            >
              {number.value}
            </button>
          ))}
        </div>

        {/* Shuffle Button */}
        <div className="text-center">
          <button
            onClick={shuffleNumbers}
            disabled={selectedNumber === null}
            className={`
              px-8 py-3 rounded-full font-semibold text-lg transition-all duration-200
              ${
                selectedNumber === null
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 shadow-lg"
              }
            `}
          >
            Shuffle
          </button>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          initializeGrid();
          setSelectedNumber(null);
        }}
        className="mt-6 px-6 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors duration-200"
      >
        🔄 Reset Grid
      </button>
      </div>
    </>
  );
}
