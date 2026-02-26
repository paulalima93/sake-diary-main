import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config'; // Forma moderna de carregar o .env

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com o banco
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Banco de dados conectado!"))
  .catch(err => console.log("Erro na conexão:", err));

// O Schema baseado no SakeForm.tsx
const SakeSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  tipo: { type: String, required: true },
  regiao: { type: String, required: true },
  teor_alcoolico: { type: Number, required: true },
  created_at: { type: Date, default: Date.now }
});

// Truque para o frontend entender o _id do Mongo como id normal
SakeSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const Sake = mongoose.model('Sake', SakeSchema);

// --- ROTAS (Endpoints) ---

// Listar
app.get('/api/sakes', async (req, res) => {
  const sakes = await Sake.find();
  res.json(sakes);
});

// Criar
app.post('/api/sakes', async (req, res) => {
  const novoSake = await Sake.create(req.body);
  res.status(201).json(novoSake);
});

// Atualizar
app.put('/api/sakes/:id', async (req, res) => {
  const sakeAtualizado = await Sake.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: sakeAtualizado });
});

// Deletar
app.delete('/api/sakes/:id', async (req, res) => {
  await Sake.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(3001, () => console.log("Servidor Backend rodando na porta 3001 🚀"));