  const properties = [
      {title: "Modern Apartment", type: "apartment", price: "low", img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994", location: "New York", cost: "$120,000"},
      {title: "Luxury Villa", type: "villa", price: "high", img: "https://images.unsplash.com/photo-1600607687920-4e4c0e1a7a2f", location: "Beverly Hills", cost: "$850,000"},
      {title: "Cozy Duplex", type: "duplex", price: "mid", img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914", location: "Chicago", cost: "$300,000"},
      {title: "City Studio", type: "studio", price: "low", img: "https://images.unsplash.com/photo-1501183638710-841dd1904471", location: "Boston", cost: "$95,000"},
      {title: "Elegant Penthouse", type: "penthouse", price: "high", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", location: "San Francisco", cost: "$1,200,000"},
      {title: "Beachside Villa", type: "villa", price: "high", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811", location: "Miami", cost: "$670,000"},
      {title: "Suburban Duplex", type: "duplex", price: "mid", img: "https://images.unsplash.com/photo-1615874959474-d609969a9efb", location: "Texas", cost: "$280,000"},
      {title: "Coastal Apartment", type: "apartment", price: "mid", img: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6", location: "Los Angeles", cost: "$220,000"},
      {title: "Downtown Studio", type: "studio", price: "low", img: "https://images.unsplash.com/photo-1617103903800-6b3b3e09c3b6", location: "Seattle", cost: "$130,000"},
      {title: "Royal Penthouse", type: "penthouse", price: "high", img: "https://images.unsplash.com/photo-1580584128400-7e3f1b4c7c7b", location: "New York", cost: "$950,000"},
      {title: "Country Villa", type: "villa", price: "mid", img: "https://images.unsplash.com/photo-1628744446606-84a3dbe9f6b1", location: "Georgia", cost: "$480,000"},
      {title: "Modern Apartment II", type: "apartment", price: "mid", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", location: "Houston", cost: "$210,000"},
      {title: "Urban Duplex", type: "duplex", price: "mid", img: "https://images.unsplash.com/photo-1615874959474-d609969a9efb", location: "New Jersey", cost: "$350,000"},
      {title: "Skyline Penthouse", type: "penthouse", price: "high", img: "https://images.unsplash.com/photo-1600585154227-08711d3d3d99", location: "Las Vegas", cost: "$1,000,000"},
      {title: "Classic Villa", type: "villa", price: "mid", img: "https://images.unsplash.com/photo-1560185127-6ed189bf02b6", location: "Florida", cost: "$450,000"},
      {title: "City Apartment", type: "apartment", price: "low", img: "https://images.unsplash.com/photo-1560185008-5bf9faccf9c9", location: "Atlanta", cost: "$140,000"},
      {title: "Small Studio", type: "studio", price: "low", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750", location: "Denver", cost: "$80,000"},
      {title: "Elegant Duplex", type: "duplex", price: "mid", img: "https://images.unsplash.com/photo-1628744446606-84a3dbe9f6b1", location: "Dallas", cost: "$310,000"},
      {title: "Seaside Villa", type: "villa", price: "high", img: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6", location: "Hawaii", cost: "$740,000"},
      {title: "Modern Penthouse", type: "penthouse", price: "high", img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994", location: "Los Angeles", cost: "$990,000"},
    ];

    const propertyList = document.getElementById("propertyList");
    const renderProperties = (list) => {
      propertyList.innerHTML = list.map(p => `
        <div class="col-md-6 col-lg-4 property-card" data-type="${p.type}" data-price="${p.price}">
          <div class="card shadow-sm h-100">
            <img src="${p.img}" class="card-img-top" alt="${p.title}">
            <div class="card-body">
              <h5 class="card-title">${p.title}</h5>
              <p class="text-muted mb-1"><i class="bi bi-geo-alt"></i> ${p.location}</p>
              <p class="fw-bold">${p.cost}</p>
              <button class="btn btn-success w-100 buy-btn">Buy Now</button>
            </div>
          </div>
        </div>
      `).join("");
    };

    renderProperties(properties);

    document.getElementById("applyFilter").addEventListener("click", () => {
      const type = document.getElementById("filterType").value;
      const price = document.getElementById("filterPrice").value;
      const filtered = properties.filter(p => 
        (type === "all" || p.type === type) && (price === "all" || p.price === price)
      );
      renderProperties(filtered);
    });