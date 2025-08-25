// lưu & lấy dữ liệu từ localStorage để truyền giữa các trang

// Nếu đang ở symptoms.html
if (document.getElementById("nextBtn")) {
  document.getElementById("nextBtn").addEventListener("click", () => {
    const selected = [];
    document.querySelectorAll("#symptomForm input[type=checkbox]:checked").forEach(c => {
      if (c.value !== "Khác") selected.push(c.value);
    });
    document.querySelectorAll("#searchResults input[type=checkbox]:checked").forEach(c => {
      selected.push(c.value);
    });

    localStorage.setItem("symptoms", JSON.stringify(selected));
    window.location.href = "summary.html";
  });

  // hiện search box khi tick "Khác"
  document.getElementById("otherSymptom").addEventListener("change", (e) => {
    document.getElementById("searchBox").classList.toggle("hidden", !e.target.checked);
  });

  // Dữ liệu mẫu cho search
  const symptomDatabase = {
    "ho": ["Ho khan", "Ho có đờm", "Ho dai dẳng"],
    "đau": ["Đau lưng", "Đau khớp", "Đau cơ"],
    "sốt": ["Sốt nhẹ", "Sốt cao"]
  };

  document.getElementById("searchInput").addEventListener("input", (e) => {
    const keyword = e.target.value.toLowerCase();
    const resultsBox = document.getElementById("searchResults");
    resultsBox.innerHTML = "";

    for (let key in symptomDatabase) {
      if (keyword.includes(key)) {
        symptomDatabase[key].forEach(sym => {
          const label = document.createElement("label");
          label.innerHTML = `<input type="checkbox" value="${sym}"> ${sym}`;
          resultsBox.appendChild(label);
        });
      }
    }
  });
}

// Nếu đang ở summary.html
if (document.getElementById("selectedSymptoms")) {
  const list = document.getElementById("selectedSymptoms");
  const symptoms = JSON.parse(localStorage.getItem("symptoms") || "[]");

  symptoms.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    list.appendChild(li);
  });
}
