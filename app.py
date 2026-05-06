from flask import Flask, render_template, request, redirect
from flask_sqlalchemy import SQLAlchemy
import os

app = Flask(__name__)

# Configurações do Banco de Dados
base_dir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(base_dir, 'database.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Definição ÚNICA da tabela
class Tarefa(db.Model):
    __table_args__ = {'extend_existing': True} # Garante que não dê erro ao recarregar
    id = db.Column(db.Integer, primary_key=True)
    conteudo = db.Column(db.String(200), nullable=False)
    data_evento = db.Column(db.String(10), nullable=True)
    horario = db.Column(db.String(5), nullable=True)

# Cria o banco de dados
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    # Ordena por data para facilitar a visualização
    lista_tarefas = Tarefa.query.order_by(Tarefa.data_evento).all()
    return render_template('index.html', tarefas=lista_tarefas)

@app.route('/adicionar', methods=['POST'])
def adicionar():
    texto_tarefa = request.form.get('tarefa')
    data_tarefa = request.form.get('data')
    horario_tarefa = request.form.get('horario')

    if texto_tarefa:
        nova_tarefa = Tarefa(
            conteudo=texto_tarefa, 
            data_evento=data_tarefa, 
            horario=horario_tarefa
        )
        db.session.add(nova_tarefa)
        db.session.commit()
    return redirect('/')

@app.route('/remover/<int:id>')
def remover(id):
    tarefa_para_deletar = Tarefa.query.get_or_404(id)
    db.session.delete(tarefa_para_deletar)
    db.session.commit()
    return redirect('/')

if __name__ == '__main__':
    app.run(debug=True)