const data = [
  { id: 4, companyName: "Tokyo Traders", contactName: "Yoshi Nagase", contactTitle: "Marketing Manager", img:"https://picsum.photos/id/101/400/200" },
  { id: 5, companyName: "Cooperativa de Quesos 'Las Cabras'", contactName: "Antonio del Valle Saavedra", contactTitle: "Export Administrator", img:"https://picsum.photos/id/102/400/200" },
  { id: 6, companyName: "Mayumi's", contactName: "Mayumi Ohno", contactTitle: "Marketing Representative", img:"https://picsum.photos/id/103/400/200" },
  { id: 7, companyName: "Pavlova Ltd.", contactName: "Ian Devling", contactTitle: "Marketing Manager", img:"https://picsum.photos/id/104/400/200" },
  { id: 8, companyName: "Specialty Biscuits Ltd.", contactName: "Peter Wilson", contactTitle: "Sales Representative", img:"https://picsum.photos/id/106/400/200" },
  { id: 9, companyName: "PB Knäckebröd AB", contactName: "Lars Peterson", contactTitle: "Sales Agent", img:"https://picsum.photos/id/106/400/200" },
  { id: 10, companyName: "Refrescos Americanas LTDA", contactName: "Carlos Diaz", contactTitle: "Marketing Manager", img:"https://picsum.photos/id/107/400/200" },
  {id: 11, compnyName: "AzTu", contactName: "Qedir Rustemzade", contactTitle: "Telebe", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnuQRa1armIbgTXkhx1ogqFiMvFAA533x77A&s" },
  {id: 12, companyName: "AzTu", contactName: "Nihad Sedreddinbeyli", contactTitle: "Telebe", img:"https://edu.gov.az/uploads/gallery/2021/6/1624517790//03-24.06.21-01.jpg"}
];

const container = document.getElementById("cardContainer");

data.forEach(item => {
  container.innerHTML += `
    <div class="col-lg-4 col-md-6 col-sm-12">
      <div class="card shadow-sm h-100">

        <div class="card-img-container">
          <img src="${item.img}">
          <div class="img-overlay">View</div>
        </div>

        <div class="card-body">
          <h5 class="card-title">${item.companyName}</h5>
          <p><strong>Contact Name:</strong> ${item.contactName}</p>
          <p><strong>Contact Title:</strong> ${item.contactTitle}</p>
        </div>
      </div>
    </div>
  `;
});
