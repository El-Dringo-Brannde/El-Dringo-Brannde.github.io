import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import './globals.css';
import HomePage from './pages/home';

const App = () => (
	<BrowserRouter>
		<Routes>
			<Route path="/" element={<HomePage />} />
			<Route path="*" element={<HomePage />} />
		</Routes>
	</BrowserRouter>
);

export default App;
