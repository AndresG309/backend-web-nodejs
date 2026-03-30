const mysql = require('mysql');

// Crear conexión a la base de datos
const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE,
    port: process.env.DATABASE_PORT
});

// Iniciar la conexión
db.connect((error) => {
    if (error) {
        console.log(error);
    } else {
        console.log("Mysql Connected to database ...");
    }
});


exports.register = (req, res) => {
    //console.log(req.body);

    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    db.query('SELECT * FROM users WHERE email = ?', [email], async function (error, results) {

        if (error) {
            console.log(error);
        }

        // Si en los resultados del query obtenemos al menos 1 registro (1 fila)
        if (results.length > 0) {
            res.render('loginpage', {
                message: 'Este correo ya ha sido registrado.'
            });
        } else {

            const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';

            db.query(query, [name, email, password], (err, result) => {
                if (err) {
                    console.error('Error al insertar usuario:', err);
                }

                console.log('Usuario insertado con ID:', result.insertId);

                req.session.user = {
                    id: result.insertId,
                    name: name,
                    email: email
                }
                req.session.save(err => {
                    if (err) {
                        console.error("Error saving session, ", err);
                    } else {
                        console.log("Sesion guardada con exito");
                    }
                })

                message = 'Registro exitoso';

                return res.render('homepage', { message, data_user: req.session.user });
            });
        }
    });

}









exports.login = (req, res) => {
    //console.log(req.body);

    const email = req.body.email;
    const password = req.body.password;

    db.query('SELECT * FROM users WHERE email = ?', [email], async function (error, results) {

        if (error) {
            console.log(error);
        }

        // Si en los resultados del query obtenemos al menos 1 registro (1 fila)
        if (results.length > 0) {
            //console.log(results);

            var data = JSON.parse(JSON.stringify(results));

            //console.log(data[0].name);

            var user_id = data[0].id;
            var user_name = data[0].name;
            var user_email = data[0].email;
            var user_password = data[0].password;

            if (user_email == email && user_password == password) {

                req.session.user = {
                    id: user_id,
                    name: user_name,
                    email: user_email
                }
                console.log("Login exitoso, Sesion a guardar: ", req.session.user);

                req.session.save(err => {
                    if (err) {
                        console.error("Error saving session, ", err);
                    } else {
                        console.log("Sesion guardada con exito");
                    }
                })

                message = 'Ingreso exitoso';

                return res.render('homepage', { message, data_user: req.session.user });

            } else {
                res.render('loginpage', {
                    // Enviar valor a página de inicio
                    message: 'Usuario o contraseña incorrecta.'
                });
            }

        } else {
            res.render('loginpage', {
                message: 'El usuario no existe en el sistema.'
            });
        }
    });

}

exports.logout = (req, res) => {
    console.log("Sesion a borrar: ", req.session);
    
    req.session.destroy((err) => {
        if (err){
            console.error("Error destroying session: ", err);
            return res.status(500).send("Error logging out");
        }
        res.clearCookie('connect.sid');

        message = "Sesión Cerrada Correctamente";
        res.redirect('/');
    });
}