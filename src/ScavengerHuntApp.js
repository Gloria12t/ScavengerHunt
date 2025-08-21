import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Users, Trophy, MapPin, CheckCircle, Star, Linkedin } from 'lucide-react';

const ScavengerHuntApp = () => {
  const [screen, setScreen] = useState('welcome');
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState(['', '', '']);
  const [currentStop, setCurrentStop] = useState(0);
  const [showingActivity, setShowingActivity] = useState(false);
  const [completedStops, setCompletedStops] = useState(new Set());
  const [stopData, setStopData] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [startTime] = useState(new Date());

  // Memoized constants to prevent recreations
  const successEmojis = useMemo(() => ['🎉', '🌟', '🎯', '✨', '🔥', '⭐', '💫'], []);

  const stops = useMemo(() => [
    {
      id: 1,
      title: "First Floor Reception",
      clue: "Welcome to your Honors home,\nBefore upstairs you start to roam -\nBegin your journey where guests are met,\nAt the front desk - you're not done yet!",
      activity: "Greet the front desk staff and ask about their favorite Honors memory.",
      type: "checkbox",
      fields: [{ key: 'greeted', label: 'Completed', required: true }]
    },
    {
      id: 2,
      title: "Café Area + Buddy Brew - 1st floor",
      clue: "Follow the scent of something sweet,\nWhere flowers bloom and students meet.\nA perfect stop to grab a brew -\nLook for seats and artwork too.",
      activity: "Take a group selfie in front of the flower art wall or at Buddy Brew.",
      type: "checkbox",
      fields: [{ key: 'selfie', label: 'Completed', required: true }]
    },
    {
      id: 3,
      title: "ONS Office - 2nd Floor",
      clue: "Head up one floor and take a peek,\nWhere Honors students chase unique.\nNational awards and friendly faces\nFind a suite where stars find places!",
      activity: "Say hello to someone in the office and ask where they studied in college:",
      type: "special",
      fields: [
        { key: 'person_name', label: 'Enter the name of the person you spoke with', type: 'text', required: true },
        { 
          key: 'mcq', 
          label: 'What does ONS stand for?', 
          type: 'mcq', 
          options: [
            'Office of National Students',
            'Office of National Scholars',
            'Organization of New Students',
            'Office of Notable Students'
          ],
          correct: 1,
          required: true 
        }
      ]
    },
    {
      id: 4,
      title: "Outdoor Terrace - 2nd Floor",
      clue: "Step outside for some fresh air,\nYou'll find big steps and comfy chairs.\nWhether to eat, relax, or chat -\nThis area is where it's at!",
      activity: "Take a team photo sitting on the big steps.",
      bonusActivity: "Bonus: Strike a silly pose!",
      type: "checkbox",
      fields: [{ key: 'photo', label: 'Completed', required: true }]
    },
    {
      id: 5,
      title: "Faculty Suite - 3rd floor",
      clue: "Now to the third - don't take a nap!\nIt's time to meet the teaching staff.\nProfessors' offices, just down the way -\nSay hi, shake hands, and brighten their day!",
      activity: "Introduce yourselves and ask a professor what class they're most excited to teach.",
      bonusActivity: "Bonus: Solve a riddle from the riddle book found on the reception desk ",
      type: "checkbox",
      fields: [{ key: 'professor', label: 'Completed', required: true }]
    },
    {
      id: 6,
      title: "Student Lounge - 3rd floor",
      clue: "Keep it going, you're doing great!\nThis is where students congregate.\nTo print, study, snack, or simply rest -\nYou've found a spot that's student-blessed.",
      activity: "Share your favorite study spot idea or study tip with another group.",
      type: "checkbox",
      fields: [{ key: 'study_tip', label: 'Completed', required: true }]
    },
    {
      id: 7,
      title: "Student Conference Room - 3rd floor",
      clue: "When student leaders meet and plan,\nThis is where it all began.\nMeetings, councils, voices strong -\nFind the room where plans belong!",
      activity: "As a team, create and chant a 5-second campaign slogan about surviving freshman year.",
      type: "checkbox",
      fields: [{ key: 'slogan', label: 'Completed', required: true }]
    },
    {
      id: 8,
      title: "4th Floor Reception (Advising Suite)",
      clue: "Keep climbing - almost there!\nYour next stop? Support with care.\nAdvisors wait to help your plan,\nFrom major to minor - they're your fan!",
      activity: "Say hi and ask for one quick tip about how to make the most of your advising appointments. \n\nPick the relevant answer for each advising area:",
      type: "special",
      fields: [
        { 
          key: 'bs_md', 
          label: 'BS/MD Program', 
          type: 'mcq', 
          options: [
            'Kate Ashmore', 
            'Carter Harbert',
            'Krysta Banke',
            'Reginald Lucien'
          ],
          correct: 1,
          required: true 
        },
        { 
          key: 'study_abroad', 
          label: 'Study Abroad', 
          type: 'mcq', 
          options: [
            'Megan Braunstein',
            'Kirsten Park',
            'Kevin Lee',
            'Dan Nguyen'
          ],
          correct: 0,
          required: true 
        },
        { 
          key: 'honors_llc', 
          label: 'Honors LLC', 
          type: 'mcq', 
          options: [
            'Dan Woods',
            'Carter Harbert',
            'Dan Nguyen',
            'Arnaldo Mejias'
          ],
          correct: 0,
          required: true 
        },
        { 
          key: 'director', 
          label: 'Director of Advising', 
          type: 'mcq', 
          options: [
            'Dan Nguyen',
            'Arnaldo Mejias',
            'Kirsten Park', 
            'Kevin Lee'
          ],
          correct: 1,
          required: true 
        }
      ]
    },
    {
      id: 9,
      title: "Student Lounge & Printing Station - 4th floor",
      clue: "Need to print that essay fast?\nThis is where your pages blast.\nIn the corner, just down the way -\nThis student spot will save your day!",
      activity: "Snap a photo with the printer.",
      bonusActivity: "Bonus: Pretend it's saving your grade!",
      type: "checkbox",
      fields: [{ key: 'printer', label: 'Completed', required: true }]
    },
    {
      id: 10,
      title: "Food & Culture Studio - 5th floor",
      clue: "You've reached the top - don't miss the view!\nAnd snacks and mingling wait for you.\nThis studio's got flavor and flair,\nSo head on in and meet us there!",
      activity: "Enjoy snacks, take a group photo, and get to know other Honors students!",
      type: "final",
      fields: [{ key: 'final', label: 'Completed', required: true }]
    }
  ], []);

  // Team name validation
  const validateTeamName = useCallback((name) => {
    return /^[A-Za-z\s]+$/.test(name) && name.length <= 30 && name.trim().length > 0;
  }, []);

  const canStartGame = useCallback(() => {
    return validateTeamName(teamName) && 
           teamMembers.every(member => member.trim().length > 0) &&
           teamMembers.length >= 3;
  }, [teamName, teamMembers, validateTeamName]);

  const canCompleteStop = useCallback((stopId) => {
    const stop = stops.find(s => s.id === stopId);
    const data = stopData[stopId] || {};
    
    return stop.fields.every(field => {
      if (!field.required) return true;
      if (field.type === 'text') return data[field.key]?.trim().length > 0;
      return data[field.key] !== undefined && data[field.key] !== false;
    });
  }, [stops, stopData]);

  // Optimized team member management
  const addTeamMember = useCallback(() => {
    if (teamMembers.length < 5) {
      setTeamMembers(prev => [...prev, '']);
    }
  }, [teamMembers.length]);

  const removeTeamMember = useCallback((index) => {
    if (teamMembers.length > 3) {
      setTeamMembers(prev => prev.filter((_, i) => i !== index));
    }
  }, [teamMembers.length]);

  const updateTeamMember = useCallback((index, value) => {
    if (/^[A-Za-z\s]*$/.test(value) && value.length <= 25) {
      setTeamMembers(prev => {
        const newMembers = [...prev];
        newMembers[index] = value;
        return newMembers;
      });
    }
  }, []);

  // Touch handlers for swiping (optimized)
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  const onTouchStart = useCallback((e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  }, []);

  const onTouchMove = useCallback((e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && !showingActivity) {
      setShowingActivity(true);
    }
    if (isRightSwipe && showingActivity) {
      setShowingActivity(false);
    }
  }, [touchStart, touchEnd, showingActivity]);

  // Handle field updates
  const updateStopData = useCallback((stopId, fieldKey, value) => {
    setStopData(prev => ({
      ...prev,
      [stopId]: {
        ...prev[stopId],
        [fieldKey]: value
      }
    }));
  }, []);

  // Handle MCQ answer
  const handleMcqAnswer = useCallback((stopId, fieldKey, selectedIndex, correctIndex) => {
    if (selectedIndex === correctIndex) {
      // Correct answer - save it and freeze
      updateStopData(stopId, fieldKey, selectedIndex);
    } else {
      // Wrong answer - save the wrong answer to show feedback
      updateStopData(stopId, fieldKey, selectedIndex);
    }
  }, [updateStopData]);

  // Navigation functions
  const goToPreviousStop = useCallback(() => {
    if (currentStop > 0) {
      setCurrentStop(currentStop - 1);
      setShowingActivity(false);
    }
  }, [currentStop]);

  const showSuccessMessage = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 1500);
  }, []);

  const getRandomEmoji = useCallback(() => {
    return successEmojis[Math.floor(Math.random() * successEmojis.length)];
  }, [successEmojis]);

  // Complete stop with optimized state updates
  const completeStop = useCallback(() => {
    if (canCompleteStop(stops[currentStop].id)) {
      setCompletedStops(prev => new Set([...prev, stops[currentStop].id]));
      
      if (currentStop === stops.length - 1) {
        // Final stop completed
        setConfetti(true);
        setTimeout(() => {
          setScreen('complete');
        }, 1000);
      } else {
        showSuccessMessage();
        setTimeout(() => {
          setCurrentStop(prev => prev + 1);
          setShowingActivity(false);
        }, 1500);
      }
    }
  }, [canCompleteStop, stops, currentStop, showSuccessMessage]);

  // Optimized confetti effect with cleanup
  useEffect(() => {
    if (!confetti) return;
    
    const duration = 3000;
    const interval = setInterval(() => {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 10; i++) {
        const confettiEl = document.createElement('div');
        confettiEl.className = 'confetti-particle';
        confettiEl.style.left = Math.random() * 100 + 'vw';
        confettiEl.style.backgroundColor = ['#DBE442', '#9CCB3B', '#009374', '#005432'][Math.floor(Math.random() * 4)];
        fragment.appendChild(confettiEl);
      }
      document.body.appendChild(fragment);
    }, 100);
    
    const cleanup = setTimeout(() => {
      clearInterval(interval);
      setConfetti(false);
      const confettiElements = document.querySelectorAll('.confetti-particle');
      confettiElements.forEach(el => el.remove());
    }, duration);
    
    return () => {
      clearInterval(interval);
      clearTimeout(cleanup);
    };
  }, [confetti]);

  // Memoized progress calculation
  const progress = useMemo(() => 
    ((completedStops.size) / stops.length) * 100,
    [completedStops.size, stops.length]
  );

  const currentStopData = useMemo(() => 
    stops[currentStop],
    [stops, currentStop]
  );

  // Welcome Screen
  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-4 flex flex-col">
        <div className="text-center mb-8 mt-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-yellow-400 rounded-full flex items-center justify-center">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-green-800 mb-2">JGHC Scavenger Hunt</h1>
          <p className="text-green-600">Welcome back! Let's explore your Honors home together.</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg flex-1">
          <div className="mb-6">
            <label className="block text-green-800 font-semibold mb-2">Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter your team name (letters only)"
              className="w-full p-3 border-2 border-green-200 rounded-lg focus:border-green-500 focus:outline-none"
              maxLength={30}
            />
            {teamName && !validateTeamName(teamName) && (
              <p className="text-red-500 text-sm mt-1">Team name must contain only letters and spaces (max 30 characters)</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-green-800 font-semibold mb-2">
              Team Members ({teamMembers.length}/5)
            </label>
            {teamMembers.map((member, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={member}
                  onChange={(e) => updateTeamMember(index, e.target.value)}
                  placeholder={`Member ${index + 1} name`}
                  className="flex-1 p-3 border-2 border-green-200 rounded-lg focus:border-green-500 focus:outline-none"
                  maxLength={25}
                />
                {teamMembers.length > 3 && (
                  <button
                    onClick={() => removeTeamMember(index)}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            
            {teamMembers.length < 5 && (
              <button
                onClick={addTeamMember}
                className="w-full p-2 border-2 border-dashed border-green-300 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
              >
                + Add Team Member
              </button>
            )}
            <p className="text-sm text-green-600 mt-2">Minimum 3 members required</p>
          </div>

          <button
            onClick={() => setScreen('hunt')}
            disabled={!canStartGame()}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
              canStartGame()
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Start Hunt! 
          </button>
        </div>
      </div>
    );
  }

  // Completion Screen
  if (screen === 'complete') {
    return (
      <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center text-center relative">
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl max-w-md w-full relative z-10">
          <div className="w-24 h-24 mx-auto mb-6 bg-yellow-400 rounded-full flex items-center justify-center">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-green-800 mb-4">
            Congratulations! 🎉
          </h1>
          
          <p className="text-lg text-green-700 mb-4">
            <strong>{teamName}</strong> has successfully completed the Honors Scavenger Hunt!
          </p>
          
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-green-800 mb-2">Your Team:</h3>
            <div className="text-green-700">
              {teamMembers.filter(m => m.trim()).map((member, index) => (
                <div key={index}>{member}</div>
              ))}
            </div>
          </div>
          
          <p className="text-green-600 mb-6">
            Welcome to your Honors home! You've explored every corner and met amazing people along the way.
          </p>
          
          {/* Feedback Section */}
          <div className="mb-6 text-center">
            <p className="text-green-700 mb-2">
              <a
                href="https://forms.gle/QZZJid1jvQ1As79e6"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-800 underline font-medium"
              >
                ⭐ How Was Your Hunt?
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main Hunt Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={goToPreviousStop}
            disabled={currentStop === 0}
            className={`p-2 rounded-lg transition-colors ${
              currentStop === 0 
                ? 'text-gray-300' 
                : 'text-green-600 hover:bg-green-50'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="text-center">
            <h2 className="text-lg font-bold text-green-800">{teamName}</h2>
            <p className="text-sm text-green-600">Stop {currentStop + 1} of {stops.length}</p>
          </div>
          
          <div className="w-8"></div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-green-100 rounded-full h-3">
          <div 
            className="bg-green-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Success Message Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center shadow-2xl transform animate-bounce">
            <div className="text-6xl mb-4">{getRandomEmoji()}</div>
            <h3 className="text-2xl font-bold text-green-800"> {currentStop === 2 ? "You nailed it!" : "Great Job!"}</h3>
            <p className="text-green-600"> {currentStop === 2 ? "National scholarships await!" : "Moving to next stop..."}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div 
        className="p-4 h-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {!showingActivity ? (
          /* Clue Screen */
          <div className="bg-white rounded-2xl p-6 shadow-lg min-h-96">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-green-800">Mystery Location</h2>
                <p className="text-green-600">Solve the clue to find it!</p>
              </div>
            </div>
            
            <div className="bg-green-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-green-800 mb-3">Your Clue:</h3>
              <p className="text-green-700 leading-relaxed whitespace-pre-line text-lg">
                {currentStopData.clue}
              </p>
            </div>
            
            <div className="text-center mt-6 text-green-500">
              <p className="text-sm mb-4"> Swipe left to reveal the location or challenge yourself first!</p>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={() => setShowingActivity(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:from-green-600 hover:to-green-700 flex items-center gap-2 active:scale-95"
              >
                Found the location? let's go!
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          /* Activity Screen */
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-green-800">{currentStopData.title}</h2>
                <p className="text-green-600">Complete the activity</p>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold text-green-800 mb-3">Activity:</h3>
              <p className="text-green-700 mb-4">{currentStopData.activity}</p>
              
              {currentStopData.bonusActivity && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                  <p className="text-yellow-800">
                    <Star className="w-4 h-4 inline mr-1" />
                    {currentStopData.bonusActivity}
                  </p>
                </div>
              )}
            </div>
            
            {/* Form Fields */}
            <div className="space-y-4 mb-6">
              {currentStopData.fields.map((field, index) => {
                if (field.type === 'text') {
                  return (
                    <div key={field.key}>
                      <label className="block text-green-800 font-medium mb-2">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={stopData[currentStopData.id]?.[field.key] || ''}
                        onChange={(e) => updateStopData(currentStopData.id, field.key, e.target.value)}
                        className="w-full p-3 border-2 border-green-200 rounded-lg focus:border-green-500 focus:outline-none"
                        placeholder="Enter your answer..."
                        maxLength={50}
                      />
                    </div>
                  );
                }
                
                if (field.type === 'mcq') {
                  const isCorrect = stopData[currentStopData.id]?.[field.key] === field.correct;
                  const hasAnswer = stopData[currentStopData.id]?.[field.key] !== undefined;
                  const isWrong = hasAnswer && !isCorrect;
                  
                  return (
                    <div key={field.key} className="mb-6">
                      <label className="block text-green-800 font-medium mb-3">
                        {field.label}
                      </label>
                      <div className="space-y-2">
                        {field.options.map((option, optionIndex) => (
                          <button
                            key={optionIndex}
                            onClick={() => !isCorrect && handleMcqAnswer(currentStopData.id, field.key, optionIndex, field.correct)}
                            disabled={isCorrect}
                            className={`w-full p-3 text-left border-2 rounded-lg transition-all ${
                              stopData[currentStopData.id]?.[field.key] === optionIndex
                                ? optionIndex === field.correct 
                                  ? 'border-green-500 bg-green-50'
                                  : 'border-red-500 bg-red-50'
                                : isCorrect
                                  ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                                  : 'border-green-200 hover:border-green-300 hover:bg-green-50'
                            }`}
                          >
                            {String.fromCharCode(65 + optionIndex)}. {option}
                          </button>
                        ))}
                      </div>
                      {isCorrect && (
                        <p className="text-green-600 mt-2 text-sm font-medium">
                          🎯 That's perfect!
                        </p>
                      )}
                      {isWrong && (
                        <p className="text-orange-600 mt-2 text-sm font-medium">
                          💡 Not quite right! Try asking someone in the office for help!
                        </p>
                      )}
                    </div>
                  );
                }
                              
                return (
                  <div key={field.key} className="w-full">
                    <label className="flex items-center gap-3 p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors w-full border border-green-150 shadow-sm">
                      <input
                        type="checkbox"
                        checked={stopData[currentStopData.id]?.[field.key] || false}
                        onChange={(e) => updateStopData(currentStopData.id, field.key, e.target.checked)}
                        className="w-5 h-5 text-green-600 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="text-green-800 font-medium flex-1">{field.label}</span>
                      {stopData[currentStopData.id]?.[field.key] && (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                    </label>
                  </div>
                );
              })}
            </div>
            
            {/* Navigation */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowingActivity(false)}
                className="flex-1 py-3 border-2 border-green-500 text-green-600 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Back to Clue
              </button>
              
              <button
                onClick={completeStop}
                disabled={!canCompleteStop(currentStopData.id)}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  canCompleteStop(currentStopData.id)
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {currentStop === stops.length - 1 ? 'Complete Hunt! 🏆' : 'Next Stop →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScavengerHuntApp;