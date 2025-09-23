
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('dataServiceForm');
    const messageDiv = document.getElementById('message');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const userName = document.getElementById('userName').value.trim();
        const bundle = form.elements['bundle'].value;
        let bundleMessage = '';
        switch (bundle) {
            case "1":
                bundleMessage = `Congrats ${userName}, you have received 100MB for 24hrs`;
                break;
            case "2":
                bundleMessage = `Congrats ${userName}, you have received 500MB for 24hrs`;
                break;
            case "3":
                bundleMessage = `Congrats ${userName}, you have received 1GB for 24hrs`;
                break;
            case "4":
                bundleMessage = `Congrats ${userName}, you have received 2GB for 24hrs`;
                break;
            case "5":
                bundleMessage = `Congrats ${userName}, you have received 10GB for 24hrs`;
                break;
            default:
                bundleMessage = "Invalid choice. Please select a number between 1 and 5.";
        }
        messageDiv.textContent = bundleMessage;
        form.reset();
    });
});
