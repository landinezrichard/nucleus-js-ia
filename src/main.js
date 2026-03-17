import './style.css'
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText } from 'ai';

const openrouter = createOpenRouter({
  apiKey: import.meta.env.VITE_OPENROUTER_KEY,
});

const modelos = [
  'openrouter/hunter-alpha',
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemma-3-27b-it:free',
  'cognitivecomputations/dolphin-mistral-24b-venice-edition:free',
  'openai/gpt-oss-120b:free',
];

const form = document.querySelector('form');
const submitButton = form.querySelector('button[type="submit"]');
const respuesta = document.querySelector('#app');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const prompt = form.querySelector('#prompt').value;

  // console.log("prompt: ",prompt);

  const modeloSeleccionado = document.querySelector('input[name="modelo"]:checked').value;

  // console.log("modelo seleccionado: ",modelos[modeloSeleccionado]);

  if(prompt.trim() === ''){
    alert('La consulta no puede ir vacia.');
    return;
  }

  submitButton.disabled = true;

  try {
    // Para mmás información sobre los parámetros de configuración, puedes consultar la documentación de OpenRouter: https://docs.openrouter.ai/reference/createopenrouter
    // https://ai-sdk.dev/docs/reference/ai-sdk-core/stream-text
    const result = streamText({
      model: openrouter(modelos[modeloSeleccionado]),
      prompt,
      // system: 'Eres un asistente útil y preciso.',
      // system: 'Eres un niño de 5 años, por lo que tus respuestas deben ser simples y fáciles de entender.',
    });
  
    while(respuesta.firstChild){
      respuesta.removeChild(respuesta.firstChild);
    }
  
    for await (const text of result.textStream) {
      // console.log(text);
      respuesta.append(text);
    }    
  } catch (error) {
    console.error('Error al obtener la respuesta:', error);
    respuesta.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
  } finally {
    submitButton.disabled = false;
  }
});