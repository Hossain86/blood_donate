document.addEventListener("DOMContentLoaded", () => {
    fetch('/page')
        .then(res => res.json())
        .then(data => {
            document.getElementById("navbar").innerHTML = data.navbar;
            document.getElementById("landing").innerHTML = data.landing;
            document.getElementById("donate").innerHTML = data.donate;
        });

    document.addEventListener("submit", (e) => {
        e.preventDefault();

        const lastDate = document.getElementById("lastDate").value;
        
        fetch("/api/last-donation", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ lastDate })
        })
        .then(res => res.json())
        .then(data => {
            document.getElementById("result").innerText = 
                "Last Donation Recorded: " + data.lastDate;
        });
    });
});
