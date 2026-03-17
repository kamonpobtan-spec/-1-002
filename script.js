function openModal(movie) {
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");

    const data = {
        movie1: {
            title: "Scary Movie",
            director: "Keenen Ivory Wayans",
            cast: "Anna Faris, Jon Abrahams",
            synopsis: "ภาพยนตร์ล้อเลียนหนังผีสุดฮาที่รวมความเพี้ยนไว้ในเรื่องเดียว",
            img: "Scary Movie.jpg"
        },
        movie2: {
            title: "Scream 6",
            director: "Matt Bettinelli-Olpin",
            cast: "Melissa Barrera, Jenna Ortega",
            synopsis: "การไล่ล่าครั้งใหม่ของ Ghostface ในเมืองนิวยอร์กที่ไม่มีใครหนีพ้น",
            img: "Scream 6.jpg"
        },
        movie3: {
            title: "Stranger Things",
            director: "The Duffer Brothers",
            cast: "Millie Bobby Brown, Finn Wolfhard",
            synopsis: "เรื่องราวลึกลับเหนือธรรมชาติในมิติโลกคู่ขนาน",
            img: "Stranger Things.jpg"
        }
    };

    if (data[movie]) {
        title.innerHTML = data[movie].title;
        body.innerHTML = `
            <div class="text-center mb-3">
                <img src="${data[movie].img}" class="img-fluid rounded" style="max-height: 250px;">
            </div>
            <p><b>ผู้กำกับ:</b> ${data[movie].director}</p>
            <p><b>นักแสดงนำ:</b> ${data[movie].cast}</p>
            <p><b>เรื่องย่อ:</b> ${data[movie].synopsis}</p>
        `;
        let modal = new bootstrap.Modal(document.getElementById('movieModal'));
        modal.show();
    }
}

function handleContactSubmit(event) {
    event.preventDefault();
    alert("ส่งข้อมูลเรียบร้อยแล้ว!");
    event.target.reset();
}