
const addFilmForm = document.getElementById('addFilmForm');
const adminMessage = document.getElementById('adminMessage');
const logoutButton = document.getElementById('logoutButton');

async function checkAdminLogin() {
    try {
        const response = await fetch('/api/admin/check');
        const data = await response.json();

        if (!data.authenticated) {
            window.location.href = '/login.html';
        }

    } catch (error) {
        console.error('Login check error:', error);
        window.location.href = '/login.html';
    }
}

checkAdminLogin();

addFilmForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const film = {
        title: document.getElementById('title').value,
        year: Number(document.getElementById('year').value),
        genre: document.getElementById('genre').value,
        director: document.getElementById('director').value
    };

    try {
        const response = await fetch('/api/admin/films', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(film)
        });

        const data = await response.json();

        if (response.ok) {
            adminMessage.textContent = data.message;
            addFilmForm.reset();
        } else {
            adminMessage.textContent = data.message;
        }

    } catch (error) {
        console.error('Error adding movie:', error);
        adminMessage.textContent = 'Unable to add movie.';
    }
});

logoutButton.addEventListener('click', async () => {
    try {
        const response = await fetch('/api/admin/logout', {
            method: 'POST'
        });

        if (response.ok) {
            window.location.href = '/login.html';
        } else {
            adminMessage.textContent = 'Unable to sign out.';
        }

    } catch (error) {
        console.error('Logout error:', error);
        adminMessage.textContent = 'Unable to connect to the server.';
    }
});
