const Profile = () => {
    // Por ahora el email es estático; en los próximos hitos vendrá de la autenticación
    const email = 'usuario@pizzeria.com'

    return (
        <div className="container my-5">
            <div className="col-12 col-md-6 mx-auto text-center">
                <h1 className="mb-4">Profile</h1>
                <p className="lead">Email: {email}</p>
                <button className="btn btn-danger">Cerrar sesión</button>
            </div>
        </div>
    )
}

export default Profile
