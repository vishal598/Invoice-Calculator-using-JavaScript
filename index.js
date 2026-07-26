let cart = JSON.parse(localStorage.getItem("myCart")) || [];

const productfilterinput = document.querySelector("#product-filter");
const productpriceinput = document.querySelector("#product-price");
const productqtyinput = document.querySelector("#product-qty");
const addtocartbtn = document.querySelector("#add-to-cart");
const table = document.querySelector("#card-items-body");
const totalitems = document.querySelector("#totalitems");
const subtotal = document.querySelector("#subtotal");
const gst = document.querySelector("#gstax");
const grandtotal = document.querySelector("#grandtotal");
const invoiceBtn = document.querySelector("#generate-invoice");

if(productfilterinput && productpriceinput && productqtyinput && addtocartbtn && table){
    document.addEventListener("DOMContentLoaded",()=>{
        renderCartOnReload();
        billCalculate();
        productfilterinput.focus();
    });

    const products=[
        {productId:"101",productName:"Samosa", productPrice:12},
        {productId:"102",productName:"Pizza", productPrice:300},
        {productId:"103",productName:"Pasta", productPrice:1000},
        {productId:"104",productName:"Cold-Drink", productPrice:50}
    ];

    function getData(val){
        const product= products.filter((data)=>data.productId==val);
        if(product.length<=0){
            window.alert("Invalid Product Code");
            productfilterinput.value=""
            productqtyinput.value=""
            productpriceinput.value=""
        }
        else{
            productfilterinput.value=product[0].productName;
            productpriceinput.value=product[0].productPrice;
            productqtyinput.focus();
        }
    }

    productfilterinput.addEventListener("keydown",(e)=>{
        if(e.key==="Enter" && e.target.value!==""){
            getData(e.target.value);
        }
    });

    addtocartbtn.addEventListener("click",(e)=>{
        if(productfilterinput.value==="" || productpriceinput.value==="" || productqtyinput.value===""){
            window.alert("Invalid Values");
            return;
        }
        addnewrow(productfilterinput.value,productpriceinput.value,productqtyinput.value);
        productfilterinput.value="";
        productpriceinput.value="";
        productqtyinput.value="";
        productfilterinput.focus();
    });

    function addnewrow(val1,val2,val3){
        const row=table.insertRow();
        const uniqueId=Date.now().toString();
        row.setAttribute('data-id',uniqueId);

        const td1=row.insertCell(0);
        const td2=row.insertCell(1);
        const td3=row.insertCell(2);
        const td4=row.insertCell(3);
        const td5=row.insertCell(4);
        
        td1.textContent=val1;
        td2.textContent=val2;
        td3.textContent=val3;
        td4.textContent = (Number(val2) * Number(val3)).toFixed(2);
        td5.innerHTML=`<button class="delete-btn">&#10060</button>`

        const item={
            id:uniqueId,
            productName:val1,
            productPrice:val2,
            productQty:val3,
            total: (Number(val2) * Number(val3)).toFixed(2)
        }
        cart.push(item);
        billCalculate();
        save();
    }

    table.addEventListener("click",(event)=>{
        const btn=event.target.closest(".delete-btn");
        if(btn){
            const row=btn.closest("tr");
            const rowid=row.getAttribute("data-id");
            cart=cart.filter(x=>x.id!==rowid)||[];
            save();
            billCalculate();
            row.remove();
        }
    });

    function billCalculate(){
        totalitems.textContent=cart.length;
        let sum=0.0;
        cart.forEach(i=> sum+=Number(i.total));
        subtotal.textContent=sum.toFixed(2);
        let gestt=Number(sum*0.18);
        gst.textContent=gestt.toFixed(2);
        grandtotal.textContent=(Number(gestt)+Number(sum)).toFixed(2);
    }

    function renderCartOnReload(){
        cart.forEach(i=>{
            const row =table.insertRow();
            row.setAttribute("data-id",i.id);
            const td1=row.insertCell(0);
            const td2=row.insertCell(1);
            const td3=row.insertCell(2);
            const td4=row.insertCell(3);
            const td5=row.insertCell(4);
            td1.textContent=i.productName;
            td2.textContent=i.productPrice;
            td3.textContent=i.productQty;
            td4.textContent =i.total;
            td5.innerHTML=`<button class="delete-btn">&#10060</button>`
        });
    }

    function save(){
        localStorage.setItem("myCart",JSON.stringify(cart));
    }
}


if(invoiceBtn){
    invoiceBtn.addEventListener("click", () => {
        if(cart.length === 0){
            window.alert("Cart is empty! Add items first.");
            return;
        }

        const today = new Date();
        const formattedDate = today.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        const invoiceNumber = "INV-" + Date.now();

        let invoiceHTML = `
            <div class="invoice">
                <h2>Restaurant Vishal Bagga</h2>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Invoice No:</strong> ${invoiceNumber}</p>
                <table class="invoice-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Price (₹)</th>
                            <th>Qty</th>
                            <th>Total (₹)</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        cart.forEach(item => {
            invoiceHTML += `
                <tr>
                    <td>${item.productName}</td>
                    <td>${item.productPrice}</td>
                    <td>${item.productQty}</td>
                    <td>${item.total}</td>
                </tr>
            `;
        });

        invoiceHTML += `
                    </tbody>
                </table>
                <p><strong>Subtotal:</strong> ₹${subtotal.textContent}</p>
                <p><strong>GST (18%):</strong> ₹${gst.textContent}</p>
                <p><strong>Grand Total:</strong> ₹${grandtotal.textContent}</p>
                <p><strong>Payment Method:</strong> Cash</p>
                <br><br>
                <p>Authorized Signatory: ____________________</p>
            </div>
        `;

        localStorage.setItem("invoiceData", invoiceHTML);
        window.location.href = "invoice.html";
    });
}

const invoiceSection = document.querySelector("#invoice-section");
if(invoiceSection){
    const savedInvoice = localStorage.getItem("invoiceData");
    if(savedInvoice){
        invoiceSection.innerHTML = savedInvoice;
    } else {
        invoiceSection.innerHTML = "<p>No invoice found. Please generate one from the cart page.</p>";
    }
}

const backBtn = document.querySelector("#back-btn");
if(backBtn){
    backBtn.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}
