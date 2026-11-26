function generate(n) {
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 20001) - 10000;
  return a;
}

// Спосіб 2: тримаємо 6 найбільших у відсортованому масиві (за спаданням)
function viaTopArray(a) {
  const top = [-Infinity, -Infinity, -Infinity, -Infinity, -Infinity, -Infinity];
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    if (x <= top[5]) continue;      // порівняння з останнім (найменшим із шести)
    let j = 5;
    while (j > 0 && top[j - 1] < x) { top[j] = top[j - 1]; j--; }
    top[j] = x;
  }
  return top[5];
}

// Спосіб 3: 6 разів шукаємо максимум і "витираємо" його
function viaMaxSearch(a) {
  let max = 0;
  for (let k = 0; k < 6; k++) {
    let idx = 0;
    for (let i = 1; i < a.length; i++) if (a[i] > a[idx]) idx = i;
    max = a[idx];
    a[idx] = -10001;              
  }
  return max;
}

// Спосіб 1: сортування і взяття 6-го елемента
function viaSort(a) {
  a.sort();                         // для Int32Array сортує числово, за зростанням
  return a[a.length - 6];
}

// Вимірювання часу
function measure(fn, arr) {
  const t = performance.now();
  const res = fn(arr);
  return { time: Math.round(performance.now() - t), res };
}

const sizes = [10_000, 100_000, 1_000_000, 10_000_000, 100_000_000];
const RUNS = 3;
const results = [];

for (const n of sizes) {
  const t = [[], [], []];
  for (let r = 0; r < RUNS; r++) {
    const arr = generate(n);
    const m2 = measure(viaTopArray, arr);   // не змінює масив
    const m3 = measure(viaMaxSearch, arr);  // змінює масив (але вже після способу 2)
    // Спосіб 3 зіпсував масив, тому генеруємо заново для сортування
    const arr2 = generate(n);
    const m1 = measure(viaSort, arr2);
    t[0].push(m1.time); t[1].push(m2.time); t[2].push(m3.time);
  }
  const fmt = (x) => `${Math.round(x.reduce((s, v) => s + v) / x.length)} (${x.join(" ")})`;
  results.push({ "Розмір": n, "Спосіб 1 (Сортування)": fmt(t[0]),
                 "Спосіб 2 (Масив)": fmt(t[1]), "Спосіб 3 (Максимуми)": fmt(t[2]) });
  console.log(`Готово: ${n}`);
}

console.table(results);

