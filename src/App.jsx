import React, {useEffect, useRef, useState} from 'react';
import './App.css'

import {Sentence} from "./components/Sentence.jsx";
import {Examples, ExamplesPropType} from "./components/Examples.jsx";
import {Title} from "./components/Title.jsx";
import {Progression} from "./components/Progression.jsx";
import PropTypes from "prop-types";
import {ExerciseStatus} from "./components/ExcerciseStatus.jsx";
import {Viewport} from "./components/Viewport.jsx";
import {useAppHeight} from "./hooks/useAppHeight.js";
import {useLessonProgress} from "./hooks/useLessonProgress.js";
import {LevelOverview} from "./components/LevelOverview.jsx";
import {LessonSummary} from "./components/LessonSummary.jsx";
import {KeyboardCaptureInput} from "./components/KeyboardCaptureInput.jsx";
import {ExerciseStatusManager} from "./components/ExerciseStatusManager.jsx";
import {StreakIcon} from "./components/StreakIcon.jsx";
import {HighscoreIcon} from "./components/HighscoreIcon.jsx";
import {RevealButton} from "./components/RevealButton.jsx";
import {BottomBar} from './components/BottomBar.jsx';
import {SettingsPage} from './components/SettingsPage.jsx';
import {ProfileAvatar} from './components/ProfileAvatar.jsx';
import {useProfiles} from './profiles/useProfiles.js';
import {useTheme} from './hooks/useTheme.js';
import {PullToRefresh} from './components/PullToRefresh.jsx';
import {useServiceWorkerUpdater} from './components/useServiceWorkerUpdater.jsx';
import {getLogger} from './logger';
import MorseKeyIcon from './components/MorseKeySVG.jsx';
import {Progress} from "./components/Progress.jsx";

const logger = getLogger('App');
logger.setLevel('info');

function isMobileDevice() {
    return /Mobi|Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
}

function hasHardwareKeyboard() {
    return !window.matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints === 0;
}

function shouldAutoFocusInput() {
    return hasHardwareKeyboard() || !isMobileDevice();
}

function AppContent({examples, profiles, theme}) {
    const exerciseStatus = ExerciseStatus(examples);
    const viewport = Viewport(false);
    const pwaUpdateCheckEvery = 12 * 60 * 60 * 1000; // 12 hours in milliseconds
    const keyboardCaptureRef = useRef(null);
    const shouldAutoFocus = shouldAutoFocusInput();

    const [view, setView] = useState('overview');
    const overviewScroll = useRef(null);
    const [lastLesson, setLastLesson] = useState(null); // {s, p} of the lesson played last
    const [homeToken, setHomeToken] = useState(0);
    const {isCompleted, markCompleted, getStars, recordStars} = useLessonProgress();

    const [lessonResult, setLessonResult] = useState({accuracy: 100, correct: 0, total: 0});
    const lessonLabel = Object.values(examples)[exerciseStatus.status.session]?.progressions?.[exerciseStatus.status.progression]?.introduced;

    const handleLessonComplete = (result) => {
        markCompleted(exerciseStatus.status.session, exerciseStatus.status.progression);
        recordStars(exerciseStatus.status.session, exerciseStatus.status.progression, result.stars);
        setLessonResult(result);
        setView('summary');
    };

    const exerciseStatusManager = ExerciseStatusManager(exerciseStatus, viewport, {onLessonComplete: handleLessonComplete});

    const bottomBar = (props = {}) => (
        <BottomBar
            onHome={goHome}
            profiles={profiles.profiles}
            activeId={profiles.activeId}
            onSwitchProfile={profiles.switchProfile}
            onOpenSettings={() => setView('settings')}
            {...props}
        />
    );

    const goHome = () => {
        overviewScroll.current = null; // ignore the old position, jump to the last lesson instead
        setHomeToken((t) => t + 1);
        setView('overview');
    };

    const startLesson = (session, progression) => {
        exerciseStatus.selectLesson(session, progression);
        exerciseStatusManager.setKeyboard('');
        exerciseStatusManager.startLesson(session, progression);
        setLastLesson({s: session, p: progression});
        setView('play');
    };

    useEffect(() => {
        exerciseStatusManager.setKeyboard('');
    }, [exerciseStatusManager.setKeyboard]);

    useEffect(() => {
        if ("virtualKeyboard" in navigator) {
            navigator.virtualKeyboard.overlaysContent = true;
        }
    }, []);

    useAppHeight();

    useEffect(() => {
        logger.debug("Word guessed", exerciseStatusManager.keyboard)
    }, [exerciseStatusManager.keyboard]);

    useServiceWorkerUpdater({interval: pwaUpdateCheckEvery}); // Checks for updates every minute

    function addVersionInformation() {
        let version = `Version: ${import.meta.env.VITE_APP_VERSION || ''} Commit: ${import.meta.env.VITE_APP_COMMIT || ''} Built: ${import.meta.env.VITE_APP_BUILDTIME || ''}`;
        return typeof window !== 'undefined' && (
            <div dangerouslySetInnerHTML=
                     {{__html: `<!-- ${version} -->`}}/>
        );
    }

    function forceFocusKeyboard() {
        logger.debug('forceFocusKeyboard() ', {})
        keyboardCaptureRef.current.focusInput({preventScroll: true});
    }

    function refocusKeyboardIfNecessary() {
        logger.debug('refocusKeyboardIfNecessary() ', {
            shouldAutoFocus: shouldAutoFocus,
            keyboardCaptureRef: keyboardCaptureRef.current
        });
        if (shouldAutoFocus && keyboardCaptureRef.current) {
            logger.debug('refocusKeyboardIfNecessary(): refocusing to <input> element');
            forceFocusKeyboard();
        }
    }

// Handler for focusing input on non-hardware keyboard devices when clicking main-container
    const handleMainContainerClick = (e) => {
        logger.debug('handleMainContainerClick()', e);
        forceFocusKeyboard();
        if (exerciseStatusManager.onClick) {
            exerciseStatusManager.onClick(e);
        }
    };

    // Add a handler to trigger MorseKeyIcon animation
    const handleMorseKeySOSClick = () => {
        // You can add any custom logic here if needed
        logger.debug('MorseKeyIcon icon clicked! Animation triggered.');
        refocusKeyboardIfNecessary();
    };

    if (view === 'summary') {
        return (
            <>
                {addVersionInformation()}
                <div className='app-container'>
                    <LessonSummary {...lessonResult} lessonLabel={lessonLabel} onNext={goHome}/>
                    <div className='footer'>
                        {bottomBar()}
                    </div>
                </div>
            </>
        );
    }

    if (view === 'settings') {
        return (
            <>
                {addVersionInformation()}
                <div className='app-container'>
                    <SettingsPage
                        profiles={profiles.profiles}
                        activeId={profiles.activeId}
                        onSwitch={profiles.switchProfile}
                        onAdd={profiles.addProfile}
                        onUpdate={(id, name, avatar) => {
                            profiles.renameProfile(id, name);
                            profiles.updateAvatar(id, avatar);
                        }}
                        onDelete={profiles.removeProfile}
                        theme={theme.theme}
                        onThemeChange={theme.setTheme}
                    />
                    <div className='footer'>
                        {bottomBar()}
                    </div>
                </div>
            </>
        );
    }

    if (view === 'overview') {
        return (
            <>
                {addVersionInformation()}
                <div className='app-container'>
                    <div className='header allowClick'>
                        <div className="header-bar">
                            <h1 className="overview-title">
                                <ProfileAvatar avatar={profiles.active.avatar} size={30}/>
                                <span>{profiles.active.name}</span>
                            </h1>
                            <span className="header-bar-icons">
                                <StreakIcon value={exerciseStatusManager.statistics.streak}/>
                                <HighscoreIcon value={exerciseStatusManager.statistics.high}/>
                            </span>
                        </div>
                    </div>
                    <LevelOverview
                        examples={examples}
                        isCompleted={isCompleted}
                        getStars={getStars}
                        onSelect={startLesson}
                        initialScrollTop={overviewScroll.current}
                        focus={lastLesson}
                        scrollToken={homeToken}
                        onScrollChange={(top) => {
                            overviewScroll.current = top;
                        }}
                    />
                    <div className='footer'>
                        {bottomBar({current: true})}
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            {addVersionInformation()}
            <PullToRefresh className='app-container'>
                {viewport.ViewPortStatsComponent()}
                <div className='header allowClick'>
                    <div className="header-bar">
                        <span className="header-bar-icons">
                            <StreakIcon value={exerciseStatusManager.statistics.streak}/>
                            <HighscoreIcon value={exerciseStatusManager.statistics.high}/>
                            <MorseKeyIcon
                                width={32}
                                height={18}
                                animationEnabled={true}
                                autoStart={true}
                                sentenceToAnimate={exerciseStatusManager.keyboard.at(-1)}
                                style={{marginLeft: 8, marginRight: 8, verticalAlign: 'middle', cursor: 'pointer'}}
                                onClick={handleMorseKeySOSClick}
                            />
                        </span>
                    </div>
                    <div className="title-container">
                        <Title session={exerciseStatus}/>
                        <Progress value={exerciseStatus.exercise}/>
                    </div>
                </div>
                <div className='main-container' onClick={handleMainContainerClick}>
                    <h2 className="progression">
                        {exerciseStatus.lessonType === 'drill' ? 'Word drill - read and type' : <>Lets practise letter
                            <span className="practiceLetter">{exerciseStatus.introduced}</span></>}
                    </h2>
                    <Sentence
                        text={exerciseStatus.example}
                        highlight={exerciseStatusManager.keyboard}
                        reveal={exerciseStatusManager.revealed}
                        hintIndex={exerciseStatusManager.hintIndex}
                        wordSuccessFullyGuessed={exerciseStatusManager.wordSuccessfullyGuessed}
                    />
                    <RevealButton onReveal={exerciseStatusManager.showHint}/>
                    <KeyboardCaptureInput
                        ref={keyboardCaptureRef}
                        value={exerciseStatusManager.keyboard}
                        onChange={exerciseStatusManager.onChange}
                        onKeyDown={exerciseStatusManager.onKeyDown}
                        maxLength={exerciseStatus.example.length}
                        enabled={shouldAutoFocus}
                        autoFocus={shouldAutoFocus}
                        allowFocusLossSelectors={['.theme-switcher', '.menu', '.menu-panel', '.allowClick']}
                    />
                </div>
                <Progression status={exerciseStatus}/>
                <div className='footer'>
                    {bottomBar({refocusOnClose: shouldAutoFocus})}
                </div>
            </PullToRefresh>
        </>
    )
}

AppContent.propTypes = {
    examples: ExamplesPropType,
    profiles: PropTypes.object.isRequired,
    theme: PropTypes.object.isRequired,
}

// Learner-specific state lives in AppContent, which is remounted (via key) when the profile changes
export function App({examples = Examples()}) {
    const profiles = useProfiles();
    const theme = useTheme();
    return <AppContent key={profiles.activeId} examples={examples} profiles={profiles} theme={theme}/>;
}

App.propTypes = {
    examples: ExamplesPropType,
    enabled: PropTypes.bool
}