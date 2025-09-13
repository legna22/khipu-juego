from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/kipu')
def kipu():
    return render_template('kipu.html')

@app.route('/yupana')
def yupana():
    return render_template('yupana.html')  # crea este archivo en templates

@app.route('/chacana')
def chacana():
    return render_template('chacana.html')  # crea este archivo en templates

@app.route('/perfil')
def perfil():
    return render_template('perfil.html')

if __name__ == "__main__":
    app.run(debug=True, port=8000)
