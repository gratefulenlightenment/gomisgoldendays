// 홈과 전용 페이지의 반려견 나이 입력, 환산, 결과 표시를 처리합니다.
(() => {
  const ageTable = {
    small:  [0,15,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80,84,88,92,96],
    medium: [0,15,24,28,33,37,42,47,51,56,60,65,69,74,78,83,87,92,96,101,105],
    large:  [0,15,24,30,35,40,45,50,55,61,66,72,77,82,88,93,99,104,109,115,120],
    giant:  [0,15,24,32,37,42,49,56,64,71,78,86,93,101,108,115,123]
  };

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let reveal;
  const form = document.getElementById('dog-age-form');
  const result = document.getElementById('dog-age-result');
  const resultAge = document.getElementById('result-age');
  const resultMessage = document.getElementById('result-message');
  const resultSignup = document.getElementById('result-signup');
  const signupDogName = document.getElementById('signup-dog-name');
  const yearsInput = document.getElementById('dog-years');
  const monthsInput = document.getElementById('dog-months');

  [yearsInput, monthsInput].forEach(input => {
    input.addEventListener('focus', () => {
      if (input.value === '0') input.value = '';
    });

    input.addEventListener('input', () => {
      const normalized = input.value.replace(/^0+(?=\d)/, '');
      if (input.value !== normalized) input.value = normalized;
      input.setCustomValidity('');
    });

    input.addEventListener('blur', () => {
      if (input.value === '') input.value = '0';
    });
  });

  function humanAge(dogAge, size) {
    if (dogAge <= 0.5) return dogAge * 20;
    if (dogAge < 1) return 10 + ((dogAge - 0.5) * 10);

    const table = ageTable[size];
    const whole = Math.floor(dogAge);
    const fraction = dogAge - whole;

    if (whole < table.length - 1) {
      return table[whole] + ((table[whole + 1] - table[whole]) * fraction);
    }

    const lastIndex = table.length - 1;
    const yearlyRate = table[lastIndex] - table[lastIndex - 1];
    return table[lastIndex] + ((dogAge - lastIndex) * yearlyRate);
  }

  function goldenMessage(age) {
    if (age <= 5) return 'You’re still a baby!';
    if (age < 10) return 'You’re still young!';
    return 'You’re not old. You’re SUPER—and GOLDEN!';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (yearsInput.value === '') yearsInput.value = '0';
    if (monthsInput.value === '') monthsInput.value = '0';
    const years = yearsInput.valueAsNumber;
    const months = monthsInput.valueAsNumber;

    if (
      !Number.isInteger(years) ||
      !Number.isInteger(months) ||
      years < 0 ||
      years > 30 ||
      months < 0 ||
      months > 11 ||
      (years === 0 && months === 0)
    ) {
      yearsInput.setCustomValidity('Please enter a valid age.');
      yearsInput.reportValidity();
      return;
    }

    yearsInput.setCustomValidity('');
    monthsInput.setCustomValidity('');

    const dogAge = years + months / 12;
    const name = document.getElementById('dog-name').value.trim();
    const size = document.getElementById('dog-size').value;
    const equivalent = Math.round(humanAge(dogAge, size));
    const subject = name || 'Your dog';

    const ageValue = document.createElement('strong');
    ageValue.textContent = String(equivalent);
    resultAge.replaceChildren(subject + ' is about ', ageValue, ' in human years.');
    resultMessage.textContent = goldenMessage(dogAge);
    if (resultSignup) {
      signupDogName.textContent = name ? name + '’s' : 'Your dog’s';
      resultSignup.hidden = false;
    }
    result.classList.add('show');
    reveal?.cancel();
    if (motion.matches) {
      reveal = result.animate?.([
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 380, easing: 'ease-out' });
    }
    result.scrollIntoView({ block: 'nearest' });
  });
  form.removeAttribute('inert');
})();
