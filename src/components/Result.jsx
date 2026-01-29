import React, { useEffect, useState } from 'react';
import { getZodiacSign, ZODIAC_SIGNS } from '../utils/zodiac';

const Result = ({ data, onReset }) => {
    const [sign, setSign] = useState(null);
    const [signData, setSignData] = useState(null);
    const [chartSvg, setChartSvg] = useState(null);
    const [loadingChart, setLoadingChart] = useState(false);

    useEffect(() => {
        if (data.dob) {
            const s = getZodiacSign(data.dob);
            setSign(s);
            setSignData(ZODIAC_SIGNS[s]);
        }
    }, [data.dob]);

    useEffect(() => {
        if (data.dob && data.time && data.latitude && data.longitude) {
            setLoadingChart(true);
            const [year, month, day] = data.dob.split('-').map(Number);
            const [hours, minutes] = data.time.split(':').map(Number);

            const payload = {
                year,
                month,
                date: day,
                hours,
                minutes,
                seconds: 0,
                latitude: parseFloat(data.latitude),
                longitude: parseFloat(data.longitude),
                timezone: parseFloat(data.timezone),
                config: {
                    observation_point: "topocentric",
                    ayanamsha: "lahiri"
                }
            };

            fetch('https://json.freeastrologyapi.com/horoscope-chart-svg-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'aOqlPi6Y991BOtYD18Wy59Vt82cse6hG3pqg8Vf4'
                },
                body: JSON.stringify(payload)
            })
                .then(res => res.json())
                .then(result => {
                    if (result.statusCode === 200) {
                        setChartSvg(result.data); // The API returns the SVG string in data
                    } else {
                        console.error("API Error", result);
                    }
                    setLoadingChart(false);
                })
                .catch(err => {
                    console.error("Failed to fetch chart", err);
                    setLoadingChart(false);
                });
        }
    }, [data]);

    if (!sign || !signData) return null;

    return (
        <div className="glass-card result-container animate-slide-up">
            <div className="result-header">
                <h2 className="greeting">Salam, {data.name}</h2>
                <div className="zodiac-badge">
                    <span className="sign-icon">{getIconForSign(sign)}</span>
                    <span className="sign-name">{signData.label}</span>
                </div>
            </div>

            <div className="info-grid extended-grid">
                <div className="info-item">
                    <label>Ünsür</label>
                    <p>{signData.element}</p>
                </div>
                <div className="info-item">
                    <label>Planet</label>
                    <p>{signData.rulingPlanet}</p>
                </div>
                <div className="info-item">
                    <label>Qrup</label>
                    <p>{signData.group}</p>
                </div>
            </div>

            <div className="section personality-section">
                <h3>Xarakterik Xüsusiyyətlər</h3>
                <p className="long-text">{signData.personality}</p>
            </div>

            <div className="section details-section">
                <h3>Detallı Məlumat</h3>
                <ul className="details-list">
                    {/* ... keeping the same list as before ... */}
                    <li><strong>Uğurlu Gün:</strong> {signData.luckyDay}</li>
                    <li><strong>Uğurlu Rəqəm:</strong> {signData.luckyNumber}</li>
                    <li><strong>Uğurlu Daş:</strong> {signData.luckyStone}</li>
                    <li><strong>Uğurlu Rəng:</strong> {signData.luckyColor}</li>
                    <li><strong>Uğurlu Çiçək:</strong> {signData.luckyFlower}</li>
                    <li><strong>Uğurlu Qoxu:</strong> {signData.luckyScent}</li>
                    <li><strong>Ən Qabarıq Xüsusiyyət:</strong> {signData.trait}</li>
                    <li><strong>Ən Böyük İdeal:</strong> {signData.ideal}</li>
                    <li><strong>Ən Böyük Səhv:</strong> {signData.mistake}</li>
                    <li><strong>Ən Böyük Arzu:</strong> {signData.desire}</li>
                    <li><strong>Sevdiyi Musiqi:</strong> {signData.music}</li>
                    <li><strong>Ehtimal Olunan Xəstəliklər:</strong> {signData.diseases}</li>
                </ul>
            </div>

            <div className="section compatibility-section">
                <h3>Uyğunluq</h3>
                <div className="compatibility-box">
                    <p><strong>Yaxşı yola getdikləri:</strong> {signData.compatible}</p>
                    <p><strong>Yola getmədikləri:</strong> {signData.incompatible}</p>
                </div>
            </div>

            <div className="section chart-section">
                <h3>Doğum Xəritəniz</h3>
                {loadingChart ? (
                    <p className="loading-text">Xəritə hazırlanır...</p>
                ) : chartSvg ? (
                    <div className="chart-container" dangerouslySetInnerHTML={{ __html: chartSvg }} />
                ) : (
                    <p className="loading-text">Xəritəni yükləmək mümkün olmadı.</p>
                )}
            </div>

            <div className="section fortune-section">
                <h3>Sizi Nə Gözləyir (Ümumi)</h3>
                <p className="fortune-text">"{signData.fortune}"</p>
            </div>

            <button onClick={onReset} className="reset-btn">
                Yenidən Yoxla
            </button>
        </div>
    );
};

function getIconForSign(sign) {
    const icons = {
        Aries: "♈", Taurus: "♉", Gemini: "♊", Cancer: "♋",
        Leo: "♌", Virgo: "♍", Libra: "♎", Scorpio: "♏",
        Sagittarius: "♐", Capricorn: "♑", Aquarius: "♒", Pisces: "♓"
    };
    return icons[sign] || "⭐";
}

export default Result;
