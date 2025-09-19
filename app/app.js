const container = document.getElementById('productsContainer');
const count = 2;

for (let i = 0; i < count; i++) {
  const div = document.createElement('div');
  div.innerHTML = `
    <label>نام محصول ${i + 1}:</label>
    <input type="text" name="name${i}" required />
    
    <label>قیمت (تومان):</label>
    <input type="number" name="price${i}" min="0"  required />
    
    <label>تعداد:</label>
    <input type="number" name="quantity${i}" min="1"  required />
    <br><br>
  `;
  container.appendChild(div);
}

document.getElementById('productForm').onsubmit = function(e) {
  e.preventDefault();
  const out = document.getElementById('output');
  out.innerHTML = '<h3>محصولات ثبت شده:</h3>';

  for (let i = 0; i < count; i++) {
    const n = this['name' + i].value.trim();
    const p = parseInt(this['price' + i].value).toLocaleString();
    const q = this['quantity' + i].value;

    out.innerHTML += `
      <div>
        <strong>محصول ${i + 1}:</strong><br>
        نام: ${n} <br>
        قیمت: ${p} تومان<br>
        تعداد: ${q}
      </div>
    `;
  }
};
