from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/kipu")
def kipu():
    return render_template("kipu.html")

@app.route("/yupana")
def yupana():
    return render_template("yupana.html")

@app.route("/chacana")
def chacana():
    return render_template("chacana.html")

@app.route("/perfil")
def perfil():
    return render_template("perfil.html")

# Manejo de error 404 (página no encontrada)
@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404
