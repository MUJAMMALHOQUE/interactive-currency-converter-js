import './style.css'; 
import { fetchExchangeRates } from './api.js';
import { convertCurrency } from './converter.js';

const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const resultText = document.getElementById('result');

async function handleConversion() {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    resultText.innerText = 'Please enter a valid amount';
    return;
  }

  resultText.innerText = 'Converting...';

  // এপিআই থেকে সরাসরি রেটস অবজেক্ট নিয়ে আসা হচ্ছে
  const rates = await fetchExchangeRates(from);
  
  // কাজের সুবিধার জন্য আমরা কনসোলে রেটটি একবার দেখে নিব
  console.log("Fetched Rates:", rates);

  if (rates && rates[to]) {
    const targetRate = rates[to];
    // কনভার্টার মডিউল দিয়ে ক্যালকুলেট করা হচ্ছে
    const convertedAmount = convertCurrency(amount, 1, targetRate);
    resultText.innerText = `Result: ${amount} ${from} = ${convertedAmount} ${to}`;
  } else {
    resultText.innerText = 'Failed to fetch conversion rates. Try again!';
  }
}

convertBtn.addEventListener('click', handleConversion);