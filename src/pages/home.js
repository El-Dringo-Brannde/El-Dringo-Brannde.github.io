import React, { useState, useRef, useCallback } from 'react';

import NavBar from '../components/nav/bar';
import AboutMe from '../components/about/me';
import Portfolio from '../components/portfolio/portfolio';
import ProjectModal from '../components/portfolio/projectModal';
import Resume from '../components/resume/resume';
import Foot from '../components/footer/footer';
import Toast from '../components/common/toast';
import { scrollToSection } from '../utils/dom';

const HomePage = () => {
	const [selectedProject, setSelectedProject] = useState(null);
	const [toastMessage, setToastMessage] = useState('');
	const toastTimerRef = useRef(null);

	const triggerToast = useCallback(msg => {
		setToastMessage(msg);
		if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
		toastTimerRef.current = setTimeout(() => {
			setToastMessage('');
		}, 2400);
	}, []);

	return (
		<div className="min-h-screen bg-white text-[#222222] font-sans antialiased selection:bg-[#FFE4E6] selection:text-[#FF5A5F]">
			<NavBar onNavigate={scrollToSection} />
			<main>
				<AboutMe onToast={triggerToast} />
				<Portfolio onSelectProject={setSelectedProject} />
				<Resume onToast={triggerToast} />
			</main>
			<Foot onNavigate={scrollToSection} />
			<ProjectModal
				project={selectedProject}
				onClose={() => setSelectedProject(null)}
			/>
			<Toast message={toastMessage} />
		</div>
	);
};

export default HomePage;
