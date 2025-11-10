import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Upload, X, Sparkles, TrendingUp, DollarSign, 
  Zap, CheckCircle, AlertCircle, Loader2, RefreshCw,
  Eye, Info, ChevronRight, Bot, ArrowRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AnimatedCard } from '../components/AnimatedCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';

interface AnalysisResult {
  quality: {
    score: number;
    grade: string;
    factors: { name: string; value: number }[];
  };
  pricing: {
    costPrice: number;
    suggestedPrice: number;
    profit: number;
    profitMargin: number;
  };
  fabricDetails: {
    type: string;
    color: string;
    texture: string;
    weight: string;
  };
  recommendations: {
    title: string;
    demand: number;
    expectedSellThrough: number;
  }[];
}

export function AIAgentPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulate AI analysis with realistic delay
  const analyzeImage = async (imageSrc: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    
    // Simulate API call with 2-3 second delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock analysis results
    const mockResult: AnalysisResult = {
      quality: {
        score: 85,
        grade: 'A',
        factors: [
          { name: 'Fabric Condition', value: 90 },
          { name: 'Color Vibrancy', value: 82 },
          { name: 'Texture Quality', value: 88 },
          { name: 'Usability', value: 80 }
        ]
      },
      pricing: {
        costPrice: 280,
        suggestedPrice: 420,
        profit: 140,
        profitMargin: 33.3
      },
      fabricDetails: {
        type: 'Cotton Blend',
        color: 'Marigold Yellow',
        texture: 'Medium Weight',
        weight: '180 GSM'
      },
      recommendations: [
        { title: 'Kantha Cushion Cover', demand: 92, expectedSellThrough: 88 },
        { title: 'Block Print Tote Bag', demand: 78, expectedSellThrough: 75 },
        { title: 'Patchwork Table Runner', demand: 65, expectedSellThrough: 68 }
      ]
    };
    
    setAnalysisResult(mockResult);
    setIsAnalyzing(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageSrc = e.target?.result as string;
        setUploadedImage(imageSrc);
        analyzeImage(imageSrc);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = async () => {
    setCameraError(null);
    
    // Check if mediaDevices API is available
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Camera access is not supported in this browser. Please use the upload option instead.');
      return;
    }

    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraError(null);
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setShowCamera(false);
      
      // Handle specific error types with user-friendly messages
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError('Camera permission denied. Please allow camera access in your browser settings, or use the "Upload Photo" option below.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError('No camera found on this device. Please use the "Upload Photo" option below.');
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setCameraError('Camera is already in use by another application. Please close other apps and try again, or use the "Upload Photo" option.');
      } else if (err.name === 'OverconstrainedError' || err.name === 'ConstraintNotSatisfiedError') {
        setCameraError('Camera settings not compatible. Trying alternative settings...');
        // Try again with simpler constraints
        try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = fallbackStream;
            setShowCamera(true);
            setCameraError(null);
          }
        } catch (fallbackErr) {
          setCameraError('Unable to access camera. Please use the "Upload Photo" option below.');
          setShowCamera(false);
        }
      } else if (err.name === 'NotSupportedError') {
        setCameraError('Camera is not supported in this browser. Please use the "Upload Photo" option below.');
      } else if (err.name === 'SecurityError') {
        setCameraError('Camera access blocked for security reasons. Please ensure you\'re using HTTPS or use the "Upload Photo" option.');
      } else {
        setCameraError('Unable to access camera. Please use the "Upload Photo" option below.');
      }
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageSrc = canvas.toDataURL('image/jpeg');
        setUploadedImage(imageSrc);
        analyzeImage(imageSrc);
        
        // Stop camera stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        setShowCamera(false);
      }
    }
  };

  const resetAnalysis = () => {
    setUploadedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setCameraError(null);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-[#216E5A]/5 via-[#7A5C3E]/5 to-[#F29F05]/5 relative overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#F29F05]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24 relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-[#F29F05]/10 text-[#F29F05] hover:bg-[#F29F05]/20">
                <Sparkles className="mr-2" size={14} />
                AI-Powered Assistant
              </Badge>
            </motion.div>
            <h1 className="mb-6">AI Jhut Quality & Price Analyzer</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              Upload or capture a photo of your textile waste (jhut) and get instant AI-powered quality assessment, pricing recommendations, and profit calculations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Analyzer Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: Upload/Camera Interface */}
            <div className="lg:col-span-2">
              <AnimatedCard delay={0.1}>
                <Card className="rounded-2xl border-none bg-white p-6 shadow-sm sticky top-24">
                  <h3 className="mb-4 flex items-center gap-2">
                    <Camera className="text-[#216E5A]" size={24} />
                    Capture or Upload Jhut Photo
                  </h3>
                  
                  {/* Camera View */}
                  <AnimatePresence>
                    {showCamera && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="mb-4"
                      >
                        <div className="relative aspect-square rounded-xl overflow-hidden bg-black">
                          <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                            <motion.button
                              onClick={capturePhoto}
                              className="h-16 w-16 rounded-full bg-white flex items-center justify-center shadow-lg"
                              whileTap={{ scale: 0.9 }}
                            >
                              <div className="h-12 w-12 rounded-full border-4 border-[#216E5A]" />
                            </motion.button>
                            <motion.button
                              onClick={() => {
                                const stream = videoRef.current?.srcObject as MediaStream;
                                stream?.getTracks().forEach(track => track.stop());
                                setShowCamera(false);
                              }}
                              className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center shadow-lg"
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="text-white" size={24} />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Preview Image */}
                  {uploadedImage && !showCamera && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mb-4 relative"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden bg-[#FAFAF9]">
                        <img 
                          src={uploadedImage} 
                          alt="Uploaded jhut" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <motion.button
                        onClick={resetAnalysis}
                        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-red-500 flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <X className="text-white" size={16} />
                      </motion.button>
                    </motion.div>
                  )}

                  {/* Upload Buttons */}
                  {!uploadedImage && !showCamera && (
                    <div className="space-y-3">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={handleCameraCapture}
                          className="w-full bg-[#216E5A] hover:bg-[#165445] h-16"
                          size="lg"
                        >
                          <Camera className="mr-2" size={20} />
                          Open Camera
                        </Button>
                      </motion.div>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <Separator />
                        </div>
                        <div className="relative flex justify-center">
                          <span className="bg-white px-2 text-[#6B7280]">or</span>
                        </div>
                      </div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          variant="outline"
                          className="w-full border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white h-16"
                          size="lg"
                        >
                          <Upload className="mr-2" size={20} />
                          Upload Photo
                        </Button>
                      </motion.div>
                      
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>
                  )}

                  {/* Camera Error Message */}
                  <AnimatePresence>
                    {cameraError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="mt-4 rounded-lg bg-red-50 border border-red-200 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                          <div className="flex-1">
                            <p className="text-red-800 font-medium mb-1">Camera Access Issue</p>
                            <p className="text-red-700 text-sm">{cameraError}</p>
                          </div>
                          <motion.button
                            onClick={() => setCameraError(null)}
                            className="text-red-500 hover:text-red-700"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <X size={18} />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Instructions */}
                  <div className="mt-6 rounded-lg bg-[#F29F05]/10 p-4">
                    <p className="flex items-start gap-2 text-[#F29F05]">
                      <Info size={18} className="mt-0.5 flex-shrink-0" />
                      <span>
                        For best results, capture the fabric in good lighting with the entire piece visible
                      </span>
                    </p>
                  </div>

                  {/* Camera Permission Help */}
                  {cameraError && cameraError.includes('permission') && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 rounded-lg border border-[#216E5A]/20 bg-[#216E5A]/5 p-4"
                    >
                      <p className="font-medium mb-2 text-[#216E5A]">How to enable camera access:</p>
                      <ul className="space-y-1 text-sm text-[#6B7280]">
                        <li>• <strong>Chrome/Edge:</strong> Click the lock icon in the address bar → Camera → Allow</li>
                        <li>• <strong>Firefox:</strong> Click the camera icon in the address bar → Allow</li>
                        <li>• <strong>Safari:</strong> Safari menu → Settings for this website → Camera → Allow</li>
                        <li>• <strong>Mobile:</strong> Go to browser settings → Site permissions → Camera → Allow</li>
                      </ul>
                    </motion.div>
                  )}
                </Card>
              </AnimatedCard>
            </div>

            {/* Right: Analysis Results */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {isAnalyzing && (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <Card className="rounded-2xl border-none bg-white p-12 shadow-sm text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#216E5A]/10"
                      >
                        <Loader2 className="text-[#216E5A]" size={40} />
                      </motion.div>
                      <h3 className="mb-2">Analyzing Your Jhut...</h3>
                      <p className="text-[#6B7280] mb-6">
                        Our AI is examining quality, estimating prices, and calculating profits
                      </p>
                      <div className="max-w-md mx-auto space-y-3">
                        {[
                          'Detecting fabric type and quality',
                          'Analyzing color and texture',
                          'Calculating market value',
                          'Generating recommendations'
                        ].map((step, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.3 }}
                            className="flex items-center gap-3 text-left"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ delay: index * 0.3, duration: 0.5 }}
                            >
                              <CheckCircle className="text-[#1B9E77]" size={20} />
                            </motion.div>
                            <span className="text-[#6B7280]">{step}</span>
                          </motion.div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                )}

                {!isAnalyzing && !analysisResult && !uploadedImage && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="rounded-2xl border-none bg-gradient-to-br from-[#FAFAF9] to-white p-12 shadow-sm text-center">
                      <motion.div
                        animate={{ 
                          y: [-10, 10, -10],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#216E5A]/10"
                      >
                        <Bot className="text-[#216E5A]" size={48} />
                      </motion.div>
                      <h3 className="mb-3">Ready to Analyze!</h3>
                      <p className="text-[#6B7280] max-w-md mx-auto">
                        Upload or capture a photo of your jhut to get instant AI-powered quality assessment, pricing, and profit calculations
                      </p>
                    </Card>
                  </motion.div>
                )}

                {!isAnalyzing && analysisResult && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Quality Score */}
                    <AnimatedCard delay={0.1}>
                      <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A] to-[#165445] p-8 text-white shadow-sm">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <h3 className="text-white mb-2">Quality Assessment</h3>
                            <p className="text-white/80">AI-powered fabric analysis</p>
                          </div>
                          <Badge className="bg-white/20 text-white text-xl px-4 py-2">
                            Grade {analysisResult.quality.grade}
                          </Badge>
                        </div>

                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white/90">Overall Score</span>
                            <motion.span 
                              className="text-3xl"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                            >
                              <AnimatedCounter value={`${analysisResult.quality.score}%`} />
                            </motion.span>
                          </div>
                          <Progress 
                            value={analysisResult.quality.score} 
                            className="h-3 bg-white/20"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {analysisResult.quality.factors.map((factor, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 + (index * 0.1) }}
                              className="rounded-lg bg-white/10 p-3 backdrop-blur"
                            >
                              <p className="text-white/70 mb-1">{factor.name}</p>
                              <div className="flex items-center gap-2">
                                <Progress 
                                  value={factor.value} 
                                  className="h-1.5 bg-white/20 flex-1"
                                />
                                <span className="text-white">{factor.value}%</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </AnimatedCard>

                    {/* Pricing Analysis */}
                    <AnimatedCard delay={0.2}>
                      <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <DollarSign className="text-[#F29F05]" size={24} />
                          Pricing & Profit Analysis
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="rounded-xl bg-[#FAFAF9] p-4">
                            <p className="text-[#6B7280] mb-2">Cost Price (per kg)</p>
                            <motion.p 
                              className="text-2xl text-[#7A5C3E]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                            >
                              ৳<AnimatedCounter value={analysisResult.pricing.costPrice.toString()} />
                            </motion.p>
                          </div>

                          <div className="rounded-xl bg-[#216E5A]/5 p-4">
                            <p className="text-[#6B7280] mb-2">Suggested Price (per kg)</p>
                            <motion.p 
                              className="text-2xl text-[#216E5A]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.6 }}
                            >
                              ৳<AnimatedCounter value={analysisResult.pricing.suggestedPrice.toString()} />
                            </motion.p>
                          </div>
                        </div>

                        <Separator className="my-6" />

                        <div className="grid grid-cols-2 gap-4">
                          <div className="rounded-xl bg-[#1B9E77]/5 p-4 border-2 border-[#1B9E77]/20">
                            <p className="text-[#6B7280] mb-2 flex items-center gap-2">
                              <TrendingUp size={16} />
                              Expected Profit
                            </p>
                            <motion.p 
                              className="text-3xl text-[#1B9E77]"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.7 }}
                            >
                              ৳<AnimatedCounter value={analysisResult.pricing.profit.toString()} />
                            </motion.p>
                          </div>

                          <div className="rounded-xl bg-[#F29F05]/5 p-4 border-2 border-[#F29F05]/20">
                            <p className="text-[#6B7280] mb-2 flex items-center gap-2">
                              <Zap size={16} />
                              Profit Margin
                            </p>
                            <motion.p 
                              className="text-3xl text-[#F29F05]"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.8 }}
                            >
                              <AnimatedCounter value={`${analysisResult.pricing.profitMargin.toFixed(1)}%`} />
                            </motion.p>
                          </div>
                        </div>
                      </Card>
                    </AnimatedCard>

                    {/* Fabric Details */}
                    <AnimatedCard delay={0.3}>
                      <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <Eye className="text-[#7A5C3E]" size={24} />
                          Fabric Details
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {Object.entries(analysisResult.fabricDetails).map(([key, value], index) => (
                            <motion.div
                              key={key}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 + (index * 0.1) }}
                              className="rounded-lg bg-[#FAFAF9] p-4"
                            >
                              <p className="text-[#6B7280] mb-1 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <p className="font-medium">{value}</p>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </AnimatedCard>

                    {/* Design Recommendations */}
                    <AnimatedCard delay={0.4}>
                      <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <Sparkles className="text-[#F29F05]" size={24} />
                          Recommended Products
                        </h3>

                        <div className="space-y-4">
                          {analysisResult.recommendations.map((rec, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.4 + (index * 0.1) }}
                              whileHover={{ x: 5 }}
                              className="rounded-xl border border-[#216E5A]/20 bg-[#FAFAF9] p-6 cursor-pointer group"
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h4 className="mb-1">{rec.title}</h4>
                                  <p className="text-[#6B7280]">
                                    Market demand: <span className="text-[#1B9E77] font-medium">{rec.demand}%</span>
                                  </p>
                                </div>
                                <Badge className="bg-[#F29F05]/10 text-[#F29F05] hover:bg-[#F29F05]/20">
                                  {rec.expectedSellThrough}% sell-through
                                </Badge>
                              </div>

                              <div className="mb-2">
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-[#6B7280]">Expected Success Rate</span>
                                  <span className="text-[#216E5A] font-medium">{rec.expectedSellThrough}%</span>
                                </div>
                                <Progress value={rec.expectedSellThrough} className="h-2" />
                              </div>

                              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                                <span className="text-[#6B7280]">View Design Templates</span>
                                <ChevronRight className="text-[#216E5A] group-hover:translate-x-1 transition-transform" size={20} />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </AnimatedCard>

                    {/* Action Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="flex flex-wrap gap-4"
                    >
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={resetAnalysis}
                          size="lg"
                          className="bg-[#216E5A] hover:bg-[#165445]"
                        >
                          <RefreshCw className="mr-2" size={20} />
                          Analyze Another Jhut
                        </Button>
                      </motion.div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white"
                        >
                          Save to Dashboard
                          <ArrowRight className="ml-2" size={20} />
                        </Button>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">How AI Analysis Works</h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              Our edge AI model runs directly on your device for instant, offline-capable analysis
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Camera,
                title: 'Capture or Upload',
                desc: 'Take a photo with your camera or upload an existing image of your jhut',
                color: '#216E5A'
              },
              {
                icon: Zap,
                title: 'AI Processing',
                desc: 'TensorFlow Lite model analyzes fabric type, quality, color, and texture instantly',
                color: '#F29F05'
              },
              {
                icon: TrendingUp,
                title: 'Get Insights',
                desc: 'Receive quality scores, pricing recommendations, profit calculations, and design suggestions',
                color: '#1B9E77'
              }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <AnimatedCard key={index} delay={index * 0.15}>
                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm h-full">
                    <motion.div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl mb-4"
                      style={{ backgroundColor: `${step.color}15` }}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon style={{ color: step.color }} size={32} />
                    </motion.div>
                    <h3 className="mb-3">{step.title}</h3>
                    <p className="text-[#6B7280]">{step.desc}</p>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        <div className="container mx-auto max-w-7xl px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Bot className="mx-auto mb-6 text-white" size={48} />
            <h2 className="mb-4 text-white">Start Using AI Analysis Today</h2>
            <p className="mb-8 text-white/90 max-w-2xl mx-auto">
              Join our pilot program and get free access to the AI jhut analyzer. Help us improve the model with your feedback.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white text-[#216E5A] hover:bg-white/90">
                  Join Pilot Program
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Learn More
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
