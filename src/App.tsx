import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { GlassCard } from './components/GlassCard';
import { ProfileButton } from './components/ProfileButton';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Lunar, Solar } from 'lunar-javascript';

export default function App() {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [lunarResult, setLunarResult] = useState<string | null>(null);
  const [lunarZodiac, setLunarZodiac] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const zodiacMap: { [key: string]: string } = {
    '鼠': 'Rat',
    '牛': 'Ox',
    '虎': 'Tiger',
    '兔': 'Rabbit',
    '龙': 'Dragon',
    '蛇': 'Snake',
    '马': 'Horse',
    '羊': 'Goat',
    '猴': 'Monkey',
    '鸡': 'Rooster',
    '狗': 'Dog',
    '猪': 'Pig'
  };

  const zodiacEmojiMap: { [key: string]: string } = {
    'Rat': '🐀',
    'Ox': '🐂',
    'Tiger': '🐅',
    'Rabbit': '🐇',
    'Dragon': '🐉',
    'Snake': '🐍',
    'Horse': '🐴',
    'Goat': '🐐',
    'Monkey': '🐵',
    'Rooster': '🐓',
    'Dog': '🐕',
    'Pig': '🐖'
  };

  const handleConvert = () => {
    const yearNum = parseInt(year);
    const monthNum = parseInt(month);
    const dayNum = parseInt(day);

    if (!year || !month || !day || isNaN(yearNum) || isNaN(monthNum) || isNaN(dayNum)) {
      setLunarResult('Please enter a valid date.');
      setLunarZodiac(null);
      setShowResult(true);
      return;
    }

    if (yearNum < 1 || monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) {
      setLunarResult('Please enter a valid date.');
      setLunarZodiac(null);
      setShowResult(true);
      return;
    }

    try {
      const dateToConvert = new Date(yearNum, monthNum - 1, dayNum);
      const solar = Solar.fromDate(dateToConvert);
      const lunar = solar.getLunar();
      
      const lunarYear = lunar.getYear();
      const lunarMonth = lunar.getMonth().toString().padStart(2, '0');
      const lunarDay = lunar.getDay().toString().padStart(2, '0');
      const zodiacChinese = lunar.getYearShengXiao();
      const zodiacEnglish = zodiacMap[zodiacChinese] || zodiacChinese;
      const zodiacEmoji = zodiacEmojiMap[zodiacEnglish] || '';
      
      setLunarResult(`${lunarYear}-${lunarMonth}-${lunarDay} 🌕`);
      setLunarZodiac(`Zodiac: ${zodiacEmoji} ${zodiacEnglish} Year`);
      setShowResult(true);
    } catch (error) {
      setLunarResult('Invalid date. Please try again.');
      setLunarZodiac(null);
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setYear('');
    setMonth('');
    setDay('');
    setLunarResult(null);
    setLunarZodiac(null);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4">
      {/* Profile Button */}
      <ProfileButton />

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E0C3FC] via-[#8EC5FC] to-[#B6E3FF]" />
      
      {/* Animated Background Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-20 w-96 h-96 bg-purple-300/40 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-blue-300/40 rounded-full blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-white drop-shadow-lg mb-2">
            Convert Your Birthday to the Lunar Calendar 🌙
          </h1>
          <p className="text-white/80 drop-shadow-sm">Discover your lunar birth date</p>
        </motion.div>

        {/* Input Section */}
        <GlassCard className="p-10 mb-6" delay={0.2}>
          <div className="space-y-8">
            {/* Section Label */}
            <div className="text-center">
              <Label className="text-gray-800">Enter your Gregorian birthday</Label>
            </div>

            {/* Three Input Fields */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-3">
                <Label htmlFor="year" className="text-gray-800 block text-center">Year</Label>
                <Input
                  id="year"
                  type="text"
                  placeholder="1990"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  maxLength={4}
                  className="bg-white/70 border-white/60 placeholder:text-gray-400 focus:bg-white/90 transition-all duration-300 text-center h-12"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="month" className="text-gray-800 block text-center">Month</Label>
                <Input
                  id="month"
                  type="text"
                  placeholder="05"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  maxLength={2}
                  className="bg-white/70 border-white/60 placeholder:text-gray-400 focus:bg-white/90 transition-all duration-300 text-center h-12"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="day" className="text-gray-800 block text-center">Day</Label>
                <Input
                  id="day"
                  type="text"
                  placeholder="15"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  maxLength={2}
                  className="bg-white/70 border-white/60 placeholder:text-gray-400 focus:bg-white/90 transition-all duration-300 text-center h-12"
                />
              </div>
            </div>

            {/* Convert Button */}
            <Button
              onClick={handleConvert}
              className="w-full bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white border-0 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 h-12"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Convert to Lunar Calendar
            </Button>
          </div>
        </GlassCard>

        {/* Result Section */}
        <AnimatePresence>
          {showResult && lunarResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4 }}
            >
              <GlassCard className="p-10">
                <div className="text-center space-y-5">
                  <h2 className="text-gray-900">Your Lunar Birthday is:</h2>
                  <div className="py-6 space-y-3">
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-3xl text-gray-900 tracking-wide"
                    >
                      {lunarResult}
                    </motion.p>
                    {lunarZodiac && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-700"
                      >
                        {lunarZodiac}
                      </motion.p>
                    )}
                  </div>
                  <div className="pt-4 border-t border-white/50">
                    <p className="text-sm text-gray-600">
                      Based on East Asian Lunar Calendar
                    </p>
                  </div>
                  {/* Reset Button */}
                  <Button
                    onClick={handleReset}
                    className="w-full bg-gradient-to-r from-blue-400 to-purple-400 hover:from-blue-500 hover:to-purple-500 text-white border-0 shadow-[0_0_20px_rgba(96,165,250,0.4)] hover:shadow-[0_0_30px_rgba(96,165,250,0.6)] transition-all duration-300 h-12"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Restart
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
