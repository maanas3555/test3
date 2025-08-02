document.addEventListener('DOMContentLoaded', function() {
    const myForm = document.getElementById('myForm');
    const nameInput = document.getElementById('name');
    const lastNameInputGroup = document.getElementById('last_name_input_group');
    const lastNameInput = document.getElementById('last_name');
    const ageInput = document.getElementById('age');
    const cityInput = document.getElementById('city');
    const emailInput = document.getElementById('email');
    const phoneNoInput = document.getElementById('phone_no');
    const pinCodeInput = document.getElementById('pin_code');
    const passwordInput = document.getElementById('password');
    const reEnterPasswordInput = document.getElementById('re_enter_password');
    const genderSelect = document.getElementById('gender');
    const genderOtherInputGroup = document.getElementById('gender_other_input_group');
    const genderOtherInput = document.getElementById('gender_other');
    const statusSelect = document.getElementById('status');
    const messageDiv = document.getElementById('message');
    const statusCommentDiv = document.getElementById('status_comment');
    const submitButton = document.querySelector('.submit-button');
    const resetButton = document.getElementById('resetButton');
    const allTextInputs = [nameInput, lastNameInput, ageInput, cityInput, emailInput, phoneNoInput, pinCodeInput];
    const genderGroup = document.querySelector('.input-group:has(#gender)');
    const statusGroup = document.querySelector('.input-group:has(#status)');

    let isFirstSubmit = true;
    let animationInterval;
    
    // Store original button position and dimensions on load
    let originalButtonPosition = {};
    window.addEventListener('load', () => {
        const buttonRect = submitButton.getBoundingClientRect();
        const containerRect = document.querySelector('.container').getBoundingClientRect();
        originalButtonPosition = {
            left: buttonRect.left - containerRect.left,
            top: buttonRect.top - containerRect.top
        };
    });

    function generateRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        const charactersLength = characters.length;
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

    genderSelect.addEventListener('change', function() {
        if (genderSelect.value === 'other') {
            genderOtherInputGroup.classList.remove('hidden');
            genderOtherInput.setAttribute('required', 'required');
        } else {
            genderOtherInputGroup.classList.add('hidden');
            genderOtherInput.removeAttribute('required');
            genderOtherInput.value = '';
        }
    });

    function showFullScreenComment(commentText) {
        statusCommentDiv.textContent = commentText;
        statusCommentDiv.classList.add('full-screen-comment');
        setTimeout(() => {
            statusCommentDiv.classList.remove('full-screen-comment');
            statusCommentDiv.textContent = '';
        }, 3000);
    }
    
    myForm.addEventListener('submit', function(event) {
        event.preventDefault();

        messageDiv.innerHTML = '';
        messageDiv.className = 'mt-4';
        statusCommentDiv.textContent = '';

        const requiredInputs = myForm.querySelectorAll('[required]');
        let allFieldsFilled = true;
        for (const input of requiredInputs) {
            if (input.id === 'gender_other' && input.closest('.input-group').classList.contains('hidden')) {
                continue;
            }
            if (input.id === 'last_name' && lastNameInputGroup.classList.contains('hidden')) {
                continue;
            }

            if (!input.value.trim()) {
                allFieldsFilled = false;
                messageDiv.textContent = 'Please fill all required fields.';
                messageDiv.classList.add('error-message');
                return;
            }
        }
        
        if (isFirstSubmit) {
            lastNameInputGroup.classList.remove('hidden');
            lastNameInput.setAttribute('required', 'required');
            isFirstSubmit = false;
        }

        const randomChance = Math.random();
        
        if (randomChance < 0.30) { // 30% chance for password mismatch
            const passwordFields = [passwordInput, reEnterPasswordInput];
            const randomPasswordField = passwordFields[Math.floor(Math.random() * passwordFields.length)];
            randomPasswordField.value = generateRandomString(8);
            messageDiv.textContent = 'The passwords do not match. (Simulated error)';
            messageDiv.classList.add('error-message');
        } else if (randomChance < 0.60) { // 30% chance (from 30% to 60%) for column vanishing
            const visibleTextInputs = Array.from(myForm.querySelectorAll('input[type="text"]:not(#last_name), input[type="number"]'));
            if (!lastNameInputGroup.classList.contains('hidden')) {
                visibleTextInputs.push(lastNameInput);
            }
            const randomTextInput = visibleTextInputs[Math.floor(Math.random() * visibleTextInputs.length)];
            randomTextInput.value = '';
            messageDiv.textContent = `Column "${randomTextInput.name.replace('_', ' ')}" not filled. (Simulated error)`;
            messageDiv.classList.add('error-message');
        } else if (randomChance < 0.85) { // 25% chance (from 60% to 85%) for options resetting
            genderSelect.selectedIndex = 0;
            statusSelect.selectedIndex = 0;
            if (!genderOtherInputGroup.classList.contains('hidden')) {
                 genderOtherInputGroup.classList.add('hidden');
                 genderOtherInput.value = '';
            }
            messageDiv.textContent = 'The selecte gender and memory';
            messageDiv.classList.add('error-message');
        } else if (randomChance < 0.95) { // 10% chance (from 85% to 95%) for running button
            submitButton.disabled = true;
            submitButton.textContent = 'Run!!';
            submitButton.classList.add('running');

            const container = document.querySelector('.container');
            const containerWidth = container.clientWidth;
            const containerHeight = container.clientHeight;
            const buttonWidth = submitButton.offsetWidth;
            const buttonHeight = submitButton.offsetHeight;

            let animationDuration = 5000;
            let startTime = Date.now();

            function moveButton() {
                if (Date.now() - startTime > animationDuration) {
                    clearInterval(animationInterval);
                    submitButton.classList.remove('running');
                    submitButton.textContent = 'Submit';
                    submitButton.disabled = false;
                    submitButton.style.left = `${originalButtonPosition.left}px`;
                    submitButton.style.top = `${originalButtonPosition.top}px`;
                    
                    return;
                }

                const newLeft = Math.random() * (containerWidth - buttonWidth);
                const newTop = Math.random() * (containerHeight - buttonHeight);

                submitButton.style.left = `${newLeft}px`;
                submitButton.style.top = `${newTop}px`;
            }

            const currentButtonRect = submitButton.getBoundingClientRect();
            const currentContainerRect = container.getBoundingClientRect();
            submitButton.style.left = `${currentButtonRect.left - currentContainerRect.left}px`;
            submitButton.style.top = `${currentButtonRect.top - currentContainerRect.top}px`;

            animationInterval = setInterval(moveButton, 200);
        } else { // The remaining 5% chance for Thanos Snap
            const filledInputs = allTextInputs.filter(input => input.value.trim() !== '');
            const inputsToRemove = filledInputs.sort(() => 0.5 - Math.random()).slice(0, Math.ceil(filledInputs.length / 2));
            
            inputsToRemove.forEach(input => {
                input.value = '';
            });
            
            
        }
    });
});