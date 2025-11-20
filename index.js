
// Global state
    let currentStepNum = 1;
    let userData = {};
    let charts = {};

    // Wizard navigation
    function startWizard() {
      document.getElementById('landingPage').classList.add('hidden');
      document.getElementById('wizardPage').classList.remove('hidden');
    }

    function nextStep() {
      // Validate current step
      if (!validateStep(currentStepNum)) {
        return;
      }

      // Save current step data
      saveStepData(currentStepNum);

      // Hide current step
      document.getElementById(`step${currentStepNum}`).classList.add('hidden');
      
      // Move to next step
      currentStepNum++;
      
      // Show next step
      document.getElementById(`step${currentStepNum}`).classList.remove('hidden');
      document.getElementById('currentStep').textContent = currentStepNum;
      
      // Update progress
      updateProgress();
    }

    function prevStep() {
      // Hide current step
      document.getElementById(`step${currentStepNum}`).classList.add('hidden');
      
      // Move to previous step
      currentStepNum--;
      
      // Show previous step
      document.getElementById(`step${currentStepNum}`).classList.remove('hidden');
      document.getElementById('currentStep').textContent = currentStepNum;
      
      // Update progress
      updateProgress();
    }

    function updateProgress() {
      document.querySelectorAll('.progress-dot').forEach((dot, index) => {
        if (index < currentStepNum) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function validateStep(step) {
      // Basic validation
      if (step === 1) {
        const name = document.getElementById('userName').value;
        const age = document.getElementById('userAge').value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const height = document.getElementById('userHeight').value;
        const weight = document.getElementById('userWeight').value;
        
        if (!name || !age || !gender || !height || !weight) {
          alert('Please fill in all fields');
          return false;
        }
      }
      return true;
    }

    function saveStepData(step) {
      switch(step) {
        case 1:
          userData.name = document.getElementById('userName').value;
          userData.age = parseInt(document.getElementById('userAge').value);
          userData.gender = document.querySelector('input[name="gender"]:checked').value;
          userData.height = parseFloat(document.getElementById('userHeight').value);
          userData.weight = parseFloat(document.getElementById('userWeight').value);
          break;
        case 2:
          userData.goals = Array.from(document.querySelectorAll('input[name="goals"]:checked')).map(cb => cb.value);
          break;
        case 3:
          userData.activity = document.querySelector('input[name="activity"]:checked')?.value || 'moderate';
          break;
        case 4:
          userData.dietType = document.querySelector('input[name="dietType"]:checked')?.value || 'veg';
          userData.allergies = document.getElementById('allergies').value;
          userData.avoidFoods = document.getElementById('avoidFoods').value;
          userData.cuisines = document.getElementById('cuisines').value;
          break;
        case 5:
          userData.conditions = Array.from(document.querySelectorAll('input[name="conditions"]:checked')).map(cb => cb.value);
          break;
        case 6:
          userData.injuries = document.getElementById('injuries').value;
          userData.sleepQuality = document.getElementById('sleepQuality').value;
          userData.stressLevel = document.getElementById('stressLevel').value;
          userData.doctorRestrictions = document.getElementById('doctorRestrictions').value;
          break;
        case 7:
          userData.location = document.querySelector('input[name="location"]:checked')?.value || 'gym';
          userData.equipment = Array.from(document.querySelectorAll('input[name="equipment"]:checked')).map(cb => cb.value);
          userData.timeAvailable = document.getElementById('timeAvailable').value;
          break;
        case 8:
          userData.budget = parseInt(document.getElementById('budgetSlider').value);
          break;
      }
    }

    // Budget slider
    document.addEventListener('DOMContentLoaded', () => {
      const budgetSlider = document.getElementById('budgetSlider');
      const budgetValue = document.getElementById('budgetValue');
      
      if (budgetSlider) {
        budgetSlider.addEventListener('input', (e) => {
          budgetValue.textContent = e.target.value;
        });
      }

      // Initialize chatbot with welcome message
      addChatMessage('bot', 'Hello! I\'m your AI fitness assistant. Ask me anything about your diet, workout, BMI, or budget!');
    });

    function submitWizard() {
      saveStepData(8);
      
      // Show processing page
      document.getElementById('wizardPage').classList.add('hidden');
      document.getElementById('processingPage').classList.remove('hidden');
      
      // Simulate AI processing
      setTimeout(() => {
        document.getElementById('bot1').classList.add('active');
        setTimeout(() => {
          document.getElementById('bot1').classList.remove('active');
          document.getElementById('bot1').classList.add('complete');
          document.getElementById('bot2').classList.add('active');
          
          setTimeout(() => {
            document.getElementById('bot2').classList.remove('active');
            document.getElementById('bot2').classList.add('complete');
            document.getElementById('bot3').classList.add('active');
            
            setTimeout(() => {
              document.getElementById('bot3').classList.remove('active');
              document.getElementById('bot3').classList.add('complete');
              document.getElementById('bot4').classList.add('active');
              
              setTimeout(() => {
                document.getElementById('bot4').classList.remove('active');
                document.getElementById('bot4').classList.add('complete');
                
                // Generate dashboard
                setTimeout(() => {
                  generateDashboard();
                }, 500);
              }, 1000);
            }, 1000);
          }, 1000);
        }, 1000);
      }, 500);
    }

    function generateDashboard() {
      // Calculate metrics
      calculateMetrics();
      
      // Generate food suggestions
      generateFoodSuggestions();
      
      // Generate workout plan
      generateWorkoutPlan();
      
      // Generate analytics charts
      generateCharts();
      
      // Generate cost breakdown
      generateCostBreakdown();
      
      // Generate profile info
      generateProfileInfo();
      
      // Show dashboard
      document.getElementById('processingPage').classList.add('hidden');
      document.getElementById('dashboardPage').classList.remove('hidden');
      
      // Update welcome message
      document.getElementById('welcomeMessage').textContent = `Welcome back, ${userData.name}!`;
    }

    function calculateMetrics() {
      // BMI calculation
      const heightInMeters = userData.height / 100;
      const bmi = userData.weight / (heightInMeters * heightInMeters);
      document.getElementById('bmiValue').textContent = bmi.toFixed(1);
      
      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';
      document.getElementById('bmiCategory').textContent = category;
      
      // BMR calculation (Mifflin-St Jeor)
      let bmr;
      if (userData.gender === 'male') {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5;
      } else {
        bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age - 161;
      }
      
      // Activity multiplier
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        very_active: 1.725
      };
      const maintenanceCals = Math.round(bmr * activityMultipliers[userData.activity]);
      document.getElementById('maintenanceCalories').textContent = maintenanceCals;
      
      // Target calories based on goals
      let targetCals = maintenanceCals;
      if (userData.goals.includes('lose_weight')) {
        targetCals = Math.round(maintenanceCals * 0.85);
      } else if (userData.goals.includes('gain_weight') || userData.goals.includes('build_muscle')) {
        targetCals = Math.round(maintenanceCals * 1.15);
      }
      document.getElementById('targetCalories').textContent = targetCals;
      
      // Protein target (1.6-2g per kg)
      const proteinGrams = Math.round(userData.weight * 1.8);
      document.getElementById('proteinTarget').textContent = `${proteinGrams}g`;
      
      // Store for later use
      userData.bmi = bmi;
      userData.maintenanceCals = maintenanceCals;
      userData.targetCals = targetCals;
      userData.proteinTarget = proteinGrams;
    }

    function filterFoodsByAllergies(foods, allergiesText) {
      if (!allergiesText || allergiesText.trim() === '') return foods;
      
      const allergens = allergiesText.toLowerCase().split(',').map(s => s.trim());
      const allergenMap = {
        'dairy': ['paneer', 'milk', 'yogurt', 'cheese', 'curd', 'butter', 'ghee'],
        'soy': ['soya', 'soy'],
        'eggs': ['egg'],
        'peanuts': ['peanut'],
        'nuts': ['almond', 'cashew', 'walnut', 'nut'],
        'gluten': ['wheat', 'bread', 'roti'],
        'fish': ['fish', 'salmon', 'tuna'],
        'shellfish': ['shrimp', 'crab', 'lobster']
      };
      
      const keywordsToAvoid = new Set();
      allergens.forEach(allergen => {
        if (allergenMap[allergen]) {
          allergenMap[allergen].forEach(kw => keywordsToAvoid.add(kw));
        } else {
          keywordsToAvoid.add(allergen);
        }
      });
      
      return foods.filter(food => {
        const foodNameLower = food.name.toLowerCase();
        return ![...keywordsToAvoid].some(keyword => foodNameLower.includes(keyword));
      });
    }

    function generateFoodSuggestions() {
      const allFoods = [
        { name: 'Chicken Breast', protein: '31g', cost: 80, benefits: 'High protein, low fat, supports muscle growth' },
        { name: 'Paneer (Cottage Cheese)', protein: '18g', cost: 60, benefits: 'Rich in protein and calcium' },
        { name: 'Eggs', protein: '13g (2 eggs)', cost: 20, benefits: 'Complete protein source, vitamins' },
        { name: 'Soya Chunks', protein: '52g', cost: 30, benefits: 'Plant-based protein, high fiber' },
        { name: 'Greek Yogurt', protein: '10g', cost: 40, benefits: 'Probiotics, calcium, protein' },
        { name: 'Almonds', protein: '6g (28g)', cost: 50, benefits: 'Healthy fats, vitamin E' },
        { name: 'Lentils (Dal)', protein: '18g', cost: 25, benefits: 'High fiber, iron, plant protein' },
        { name: 'Chickpeas', protein: '15g', cost: 30, benefits: 'Fiber, protein, minerals' },
        { name: 'Tofu', protein: '20g', cost: 45, benefits: 'Plant protein, calcium' },
        { name: 'Fish (Salmon)', protein: '25g', cost: 120, benefits: 'Omega-3, protein, vitamin D' },
        { name: 'Brown Rice', protein: '5g', cost: 20, benefits: 'Complex carbs, fiber, energy' },
        { name: 'Oats', protein: '13g', cost: 35, benefits: 'Fiber, sustained energy' },
        { name: 'Sweet Potato', protein: '2g', cost: 25, benefits: 'Complex carbs, vitamins' },
        { name: 'Quinoa', protein: '8g', cost: 60, benefits: 'Complete protein, minerals' },
        { name: 'Whey Protein Shake', protein: '24g', cost: 70, benefits: 'Fast absorption, muscle recovery' }
      ];

      // Filter based on diet type
      let filteredFoods = allFoods;
      if (userData.dietType === 'veg') {
        filteredFoods = filteredFoods.filter(f => 
          !['Chicken Breast', 'Fish (Salmon)', 'Eggs'].includes(f.name)
        );
      } else if (userData.dietType === 'eggetarian') {
        filteredFoods = filteredFoods.filter(f => 
          !['Chicken Breast', 'Fish (Salmon)'].includes(f.name)
        );
      }

      // Filter based on allergies
      filteredFoods = filterFoodsByAllergies(filteredFoods, userData.allergies);

      // Display foods
      const container = document.getElementById('foodSuggestions');
      container.innerHTML = '';
      
      filteredFoods.slice(0, 8).forEach((food, index) => {
        const bgColors = ['var(--color-bg-1)', 'var(--color-bg-2)', 'var(--color-bg-3)', 'var(--color-bg-4)', 'var(--color-bg-5)', 'var(--color-bg-6)', 'var(--color-bg-7)', 'var(--color-bg-8)'];
        const foodEl = document.createElement('div');
        foodEl.className = 'food-item';
        foodEl.style.background = bgColors[index % bgColors.length];
        foodEl.innerHTML = `
          <div class="food-header">
            <div class="food-name">${food.name}</div>
            <div class="food-cost">₹${food.cost}</div>
          </div>
          <div class="food-details">
            <span>Protein: ${food.protein}</span>
          </div>
          <div class="food-benefits">${food.benefits}</div>
        `;
        container.appendChild(foodEl);
      });
    }

    function generateWorkoutPlan() {
      const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
      
      const workoutData = [
        {
          day: 'Monday',
          dayNum: 1,
          title: 'Chest, Triceps & Shoulders (Push Day)',
          exercises: [
            { name: 'Bench Press', sets: '4 sets × 8-10 reps' },
            { name: 'Incline Dumbbell Press', sets: '3 sets × 10-12 reps' },
            { name: 'Cable Flyes', sets: '3 sets × 12 reps' },
            { name: 'Overhead Press', sets: '4 sets × 8-10 reps' },
            { name: 'Lateral Raises', sets: '3 sets × 12-15 reps' },
            { name: 'Tricep Dips', sets: '3 sets × 10-12 reps' },
            { name: 'Cable Tricep Pushdowns', sets: '3 sets × 12-15 reps' }
          ]
        },
        {
          day: 'Tuesday',
          dayNum: 2,
          title: 'Back & Biceps (Pull Day)',
          exercises: [
            { name: 'Deadlifts', sets: '4 sets × 6-8 reps' },
            { name: 'Pull-ups', sets: '4 sets × max reps' },
            { name: 'Barbell Rows', sets: '4 sets × 8-10 reps' },
            { name: 'Lat Pulldowns', sets: '3 sets × 10-12 reps' },
            { name: 'Barbell Curls', sets: '3 sets × 10-12 reps' },
            { name: 'Hammer Curls', sets: '3 sets × 12 reps' },
            { name: 'Cable Curls', sets: '3 sets × 12-15 reps' }
          ]
        },
        {
          day: 'Wednesday',
          dayNum: 3,
          title: 'Legs & Abs (Lower Body)',
          exercises: [
            { name: 'Barbell Squats', sets: '4 sets × 8-10 reps' },
            { name: 'Leg Press', sets: '4 sets × 10-12 reps' },
            { name: 'Romanian Deadlifts', sets: '3 sets × 10 reps' },
            { name: 'Leg Curls', sets: '3 sets × 12 reps' },
            { name: 'Calf Raises', sets: '4 sets × 15-20 reps' },
            { name: 'Hanging Leg Raises', sets: '3 sets × 12-15 reps' },
            { name: 'Cable Crunches', sets: '3 sets × 15-20 reps' }
          ]
        },
        {
          day: 'Thursday',
          dayNum: 4,
          title: 'Chest, Triceps & Shoulders (Push Day)',
          exercises: [
            { name: 'Dumbbell Bench Press', sets: '4 sets × 8-10 reps' },
            { name: 'Incline Barbell Press', sets: '3 sets × 10 reps' },
            { name: 'Dumbbell Flyes', sets: '3 sets × 12 reps' },
            { name: 'Arnold Press', sets: '3 sets × 10-12 reps' },
            { name: 'Front Raises', sets: '3 sets × 12 reps' },
            { name: 'Skull Crushers', sets: '3 sets × 10-12 reps' },
            { name: 'Overhead Tricep Extension', sets: '3 sets × 12 reps' }
          ]
        },
        {
          day: 'Friday',
          dayNum: 5,
          title: 'Back & Biceps (Pull Day)',
          exercises: [
            { name: 'T-Bar Rows', sets: '4 sets × 8-10 reps' },
            { name: 'Wide Grip Pull-ups', sets: '4 sets × max reps' },
            { name: 'Cable Rows', sets: '4 sets × 10-12 reps' },
            { name: 'Face Pulls', sets: '3 sets × 15 reps' },
            { name: 'Preacher Curls', sets: '3 sets × 10-12 reps' },
            { name: 'Concentration Curls', sets: '3 sets × 12 reps each' },
            { name: 'Cable Curls', sets: '3 sets × 15 reps' }
          ]
        },
        {
          day: 'Saturday',
          dayNum: 6,
          title: 'Legs & Abs (Lower Body)',
          exercises: [
            { name: 'Front Squats', sets: '4 sets × 8-10 reps' },
            { name: 'Lunges', sets: '3 sets × 12 each leg' },
            { name: 'Leg Extensions', sets: '3 sets × 12-15 reps' },
            { name: 'Hamstring Curls', sets: '3 sets × 12 reps' },
            { name: 'Seated Calf Raises', sets: '4 sets × 20 reps' },
            { name: 'Ab Wheel Rollouts', sets: '3 sets × 10-12 reps' },
            { name: 'Plank', sets: '3 sets × 60 sec' }
          ]
        },
        {
          day: 'Sunday',
          dayNum: 0,
          title: 'Rest & Recovery Day',
          isRest: true
        }
      ];

      const container = document.getElementById('workoutPlan');
      container.innerHTML = '';

      workoutData.forEach(workout => {
        const isToday = workout.dayNum === today;
        const workoutEl = document.createElement('div');
        workoutEl.className = `workout-day ${isToday ? 'today' : ''}`;

        if (workout.isRest) {
          workoutEl.innerHTML = `
            <div class="workout-header">
              <div class="workout-day-name">${workout.day}</div>
              ${isToday ? '<span class="today-badge">TODAY\'S FOCUS</span>' : ''}
            </div>
            <div class="rest-day">
              <div class="rest-icon">😴</div>
              <div class="rest-title">Rest & Recovery</div>
              <div class="rest-desc">Take time to recover. Light stretching, walking, or yoga recommended. Stay hydrated and get good sleep.</div>
            </div>
          `;
        } else {
          workoutEl.innerHTML = `
            <div class="workout-header">
              <div class="workout-day-name">${workout.day}</div>
              ${isToday ? '<span class="today-badge">TODAY\'S FOCUS</span>' : ''}
            </div>
            <div class="workout-title">${workout.title}</div>
            <div class="exercise-list">
              ${workout.exercises.map(ex => `
                <div class="exercise-item">
                  <div class="exercise-name">${ex.name}</div>
                  <div class="exercise-sets">${ex.sets}</div>
                </div>
              `).join('')}
            </div>
          `;
        }

        container.appendChild(workoutEl);
      });
    }

    function generateCharts() {
      // Weight Progress Chart
      const weightCtx = document.getElementById('weightChart').getContext('2d');
      charts.weight = new Chart(weightCtx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
          datasets: [{
            label: 'Weight (kg)',
            data: [userData.weight, userData.weight - 0.5, userData.weight - 1, userData.weight - 1.5, userData.weight - 2, userData.weight - 2.5],
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true }
          }
        }
      });

      // Protein Intake Chart
      const proteinCtx = document.getElementById('proteinChart').getContext('2d');
      charts.protein = new Chart(proteinCtx, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Protein Intake (g)',
            data: [userData.proteinTarget - 10, userData.proteinTarget, userData.proteinTarget + 5, userData.proteinTarget - 5, userData.proteinTarget, userData.proteinTarget + 10, userData.proteinTarget - 15],
            backgroundColor: '#1FB8CD'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true }
          }
        }
      });

      // Budget Tracking Chart
      const budgetCtx = document.getElementById('budgetChart').getContext('2d');
      charts.budget = new Chart(budgetCtx, {
        type: 'doughnut',
        data: {
          labels: ['Food', 'Supplements', 'Remaining'],
          datasets: [{
            data: [userData.budget * 0.6, userData.budget * 0.2, userData.budget * 0.2],
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true }
          }
        }
      });
    }

    function generateCostBreakdown() {
      const container = document.getElementById('costBreakdown');
      const dailyFood = Math.round(userData.budget * 0.6);
      const supplements = Math.round(userData.budget * 0.2);
      const remaining = userData.budget - dailyFood - supplements;

      container.innerHTML = `
        <div style="background: var(--color-bg-1); padding: var(--space-20); border-radius: var(--radius-base); margin-bottom: var(--space-16);">
          <h3 style="font-size: var(--font-size-xl); margin-bottom: var(--space-16);">Daily Budget: ₹${userData.budget}</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-12);">
            <div style="display: flex; justify-content: space-between;">
              <span>Food Items</span>
              <strong>₹${dailyFood}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Supplements</span>
              <strong>₹${supplements}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Buffer/Savings</span>
              <strong>₹${remaining}</strong>
            </div>
          </div>
          <div style="margin-top: var(--space-16); padding-top: var(--space-16); border-top: 1px solid var(--color-border);">
            <div style="display: flex; justify-content: space-between; font-weight: var(--font-weight-semibold); font-size: var(--font-size-lg);">
              <span>Monthly Estimate</span>
              <strong style="color: var(--color-primary);">₹${userData.budget * 30}</strong>
            </div>
          </div>
        </div>
        <button class="btn btn-primary" onclick="copyBudget()">Copy Budget Details</button>
      `;
    }

    function copyBudget() {
      const text = `Daily Budget: ₹${userData.budget}\nFood: ₹${Math.round(userData.budget * 0.6)}\nSupplements: ₹${Math.round(userData.budget * 0.2)}\nMonthly: ₹${userData.budget * 30}`;
      navigator.clipboard.writeText(text).then(() => {
        alert('Budget details copied to clipboard!');
      });
    }

    function generateProfileInfo() {
      const container = document.getElementById('profileInfo');
      container.innerHTML = `
        <div style="display: grid; gap: var(--space-16);">
          <div>
            <strong>Name:</strong> ${userData.name}
          </div>
          <div>
            <strong>Age:</strong> ${userData.age} years
          </div>
          <div>
            <strong>Gender:</strong> ${userData.gender}
          </div>
          <div>
            <strong>Height:</strong> ${userData.height} cm
          </div>
          <div>
            <strong>Weight:</strong> ${userData.weight} kg
          </div>
          <div>
            <strong>BMI:</strong> ${userData.bmi.toFixed(1)}
          </div>
          <div>
            <strong>Goals:</strong> ${userData.goals.join(', ')}
          </div>
          <div>
            <strong>Diet Type:</strong> ${userData.dietType}
          </div>
          <div>
            <strong>Allergies:</strong> ${userData.allergies || 'None'}
          </div>
          <div>
            <strong>Activity Level:</strong> ${userData.activity}
          </div>
          <div>
            <strong>Daily Budget:</strong> ₹${userData.budget}
          </div>
        </div>
      `;
    }

    function switchTab(tabName) {
      // Hide all tabs
      document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
      });
      document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
      });

      // Show selected tab
      document.getElementById(`${tabName}Tab`).classList.add('active');
      event.target.classList.add('active');
    }

    // Chatbot
    function toggleChatbot() {
      const chatWindow = document.getElementById('chatbotWindow');
      chatWindow.classList.toggle('open');
    }

    function addChatMessage(sender, message) {
      const messagesContainer = document.getElementById('chatMessages');
      const messageEl = document.createElement('div');
      messageEl.className = `chat-message ${sender}`;
      messageEl.textContent = message;
      messagesContainer.appendChild(messageEl);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function sendMessage() {
      const input = document.getElementById('chatInput');
      const message = input.value.trim();
      
      if (!message) return;
      
      addChatMessage('user', message);
      input.value = '';
      
      // Simple AI responses
      setTimeout(() => {
        let response = '';
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('bmi')) {
          response = `Your BMI is ${userData.bmi ? userData.bmi.toFixed(1) : 'not calculated yet'}. ${userData.bmi < 18.5 ? 'You are underweight.' : userData.bmi < 25 ? 'You have a healthy weight!' : userData.bmi < 30 ? 'You are overweight.' : 'You are obese.'}`;
        } else if (lowerMessage.includes('calorie') || lowerMessage.includes('calories')) {
          response = `Your maintenance calories are ${userData.maintenanceCals || 'not calculated'} and your target calories are ${userData.targetCals || 'not calculated'} based on your goals.`;
        } else if (lowerMessage.includes('protein')) {
          response = `Your daily protein target is ${userData.proteinTarget || 'not calculated'}g. Make sure to include protein-rich foods in every meal!`;
        } else if (lowerMessage.includes('budget')) {
          response = `Your daily budget is ₹${userData.budget || '300'}. This should cover your nutritional needs comfortably!`;
        } else if (lowerMessage.includes('workout')) {
          response = 'Your 7-day workout plan is designed to target all major muscle groups. Remember to warm up before each session and cool down after!';
        } else if (lowerMessage.includes('diet') || lowerMessage.includes('food')) {
          response = `Your food suggestions are personalized based on your ${userData.dietType || 'vegetarian'} diet preference and exclude ${userData.allergies || 'no allergies'}. Check the Planner tab for details!`;
        } else {
          response = 'I can help you with information about your BMI, calories, protein targets, budget, workout plan, and diet suggestions. What would you like to know?';
        }
        
        addChatMessage('bot', response);
      }, 500);
    }

    // Allow sending message with Enter key
    document.addEventListener('DOMContentLoaded', () => {
      const chatInput = document.getElementById('chatInput');
      if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
            sendMessage();
          }
        });
      }
    });

    function resetApp() {
      if (confirm('Are you sure you want to start over? All your data will be lost.')) {
        location.reload();
      }
    }
