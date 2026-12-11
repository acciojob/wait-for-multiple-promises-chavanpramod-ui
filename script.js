//your JS code here. If required.
const tbody = document.getElementById("output");

function renderLoadingRow() {
  if (!tbody) return;
  tbody.innerHTML = `
    <tr id="loading">
      <td colspan="2">Loading...</td>
    </tr>
  `;
}

function createTimedPromise(label) {
  const delayMs = 1000 + Math.random() * 2000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: label,
        seconds: delayMs / 1000,
      });
    }, delayMs);
  });
}

function renderResults(results, totalSeconds) {
  if (!tbody) return;
  tbody.innerHTML = "";

  results.forEach((item) => {
    const tr = document.createElement("tr");
    const nameTd = document.createElement("td");
    const timeTd = document.createElement("td");

    nameTd.textContent = item.name;
    timeTd.textContent = item.seconds.toFixed(3);

    tr.appendChild(nameTd);
    tr.appendChild(timeTd);
    tbody.appendChild(tr);
  });

  const totalTr = document.createElement("tr");
  const totalLabelTd = document.createElement("td");
  const totalValueTd = document.createElement("td");

  totalLabelTd.textContent = "Total";
  totalValueTd.textContent = totalSeconds.toFixed(3);

  totalTr.appendChild(totalLabelTd);
  totalTr.appendChild(totalValueTd);
  tbody.appendChild(totalTr);
}

function trackPromises() {
  renderLoadingRow();

  const startTime = performance.now();
  const promises = [
    createTimedPromise("Promise 1"),
    createTimedPromise("Promise 2"),
    createTimedPromise("Promise 3"),
  ];

  Promise.all(promises).then((results) => {
    const elapsedSeconds = (performance.now() - startTime) / 1000;
    const maxPromiseSeconds = Math.max(...results.map((r) => r.seconds));
    const totalSeconds = Math.max(elapsedSeconds, maxPromiseSeconds);
    renderResults(results, totalSeconds);
  });
}

trackPromises();