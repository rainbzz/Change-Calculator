
// Wait for page to fully load before running code
window.addEventListener('load', function() { 
  const calculateButton = document.getElementById('calculate-change');
  const totalAmountInput = document.getElementById('amount-due');
  const paidAmountInput = document.getElementById('amount-received');

  calculateButton.addEventListener('click', function() {
      const total = parseFloat(totalAmountInput.value) || 0;
      const paid = parseFloat(paidAmountInput.value) || 0; // || 0 means "if nothing entered, use 0" prevents NaN
      const change = paid - total;

      if (change < 0) {
          alert('Amount paid is less than total amount!');
          return;
        }

      animateCounter(change);
      calculateBreakdown(change);
      animateCoins();
  });
  // fancy animation to count up to the change amount
  function animateCounter(finalAmount) {
      // this will split between whole numbers and decimal amount
      const dollarsEl = document.getElementById('dollars-output');
      const centsEl = document.getElementById('cents-output');
      const dollars = Math.floor(finalAmount); // this shows the whole numebers
      const cents = Math.round((finalAmount - dollars) * 100); // this for the cents

      // Set values immediately for tests
      dollarsEl.textContent = dollars;
      centsEl.textContent = '.' + cents.toString().padStart(2, '0');

      // WIP WIP WIP WIP WIP
      // animation parameters so that it smoothly reaches desired amount
      // let currentDollars = 0;
      // let currentCents = 0;
      // const duration = 1000; // total time to reach conclusion of animation (unless loading lag)
      // const steps = 50;
      // const dollarStep = dollars / steps;
      // const centStep = cents / steps;
      // const interval = duration / steps;

      // const timer = setInterval(() => {
      //     currentDollars += dollarStep;
      //     currentCents += centStep;

      //     if (currentDollars >= dollars) {
      //         currentDollars = dollars; 
      //         currentCents = cents; // both dollars and cents show exact value
      //         clearInterval(timer); // this stops the animation
      //     }

      //     // live on-screen update
      //     dollarsEl.textContent = Math.floor(currentDollars);
      //     centsEl.textContent = '.' + Math.floor(currentCents).toString().padStart(2, '0');
      // }, interval);
      // WIP WIP WIP WIP WIP
  }
  // the actual brains for the calculation
  function calculateBreakdown(change) {
      let remaining = Math.round(change * 100);
      const bills = [2000, 1000, 500, 100];
      const billEls = ['bill-20', 'bill-10', 'bill-5', 'bill-1'];

      bills.forEach((bill, index) => {
      const count = Math.floor(remaining / bill);
      remaining = remaining % bill;
      
      const el = document.getElementById(billEls[index]);
      const countEl = el.querySelector('.count');
      const valueEl = el.querySelector('.value-amount');
      countEl.textContent = count;
      valueEl.textContent = '$' + (count * bill / 100).toFixed(2);
      });
      // same thing, but for coins
      const coins = [25, 10, 5, 1];
      const coinNames = ['quarters', 'dimes', 'nickels', 'pennies'];
      const coinIds = ['coin-quarter', 'coin-dime', 'coin-nickel', 'coin-penny'];

      coins.forEach((coin, index) => {
      const count = Math.floor(remaining / coin);
      remaining = remaining % coin;
      
      const countEl = document.getElementById(coinNames[index] + '-output');
      countEl.textContent = count;
      
      // Update the value display
      const coinContainer = document.getElementById(coinIds[index]);
      const valueEl = coinContainer.querySelector('.coin-value');
      valueEl.textContent = '$' + (count * coin / 100).toFixed(2);
        });
    }
    // fancy animation to show coins
    function animateCoins() {
        // Add coin animation logic here if needed
    }
  });