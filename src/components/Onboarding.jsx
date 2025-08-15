import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Brain, ArrowRight, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import '../App.css'

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    gate_exam_year: '',
    discipline: '',
    target_score: '',
    previous_attempts: false,
    daily_hours: 4,
    weak_areas: [],
    preferences: {}
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { updateProfile } = useAuth()
  const navigate = useNavigate()

  const totalSteps = 4
  const progressPercentage = (currentStep / totalSteps) * 100

  const disciplines = [
    'Computer Science and Information Technology',
    'Electronics and Communication Engineering',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Aerospace Engineering',
    'Biotechnology',
    'Instrumentation Engineering',
    'Production and Industrial Engineering',
    'Metallurgical Engineering',
    'Mining Engineering',
    'Petroleum Engineering',
    'Agricultural Engineering',
    'Architecture and Planning',
    'Biomedical Engineering',
    'Environmental Science and Engineering',
    'Geology and Geophysics',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Engineering Sciences'
  ]

  const commonWeakAreas = [
    'General Aptitude',
    'Engineering Mathematics',
    'Programming and Data Structures',
    'Algorithms',
    'Theory of Computation',
    'Computer Organization and Architecture',
    'Operating System',
    'Databases',
    'Computer Networks',
    'Digital Logic',
    'Control Systems',
    'Signals and Systems'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleWeakAreaToggle = (area) => {
    setFormData(prev => ({
      ...prev,
      weak_areas: prev.weak_areas.includes(area)
        ? prev.weak_areas.filter(item => item !== area)
        : [...prev.weak_areas, area]
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError('')

    try {
      const profileData = {
        ...formData,
        preferences: {
          daily_hours: formData.daily_hours,
          weak_areas: formData.weak_areas
        }
      }

      const result = await updateProfile(profileData)
      
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError('An error occurred while saving your profile')
    } finally {
      setLoading(false)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return true // Welcome step
      case 2:
        return formData.discipline && formData.gate_exam_year
      case 3:
        return true // Timeline step has defaults
      case 4:
        return true // Preferences step is optional
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center">
            <Brain className="h-10 w-10 text-blue-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">GATE Study Planner</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Step {currentStep} of {totalSteps}</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {currentStep === 1 && "Welcome to GATE Study Planner"}
              {currentStep === 2 && "Choose Your GATE Discipline"}
              {currentStep === 3 && "Set Your Study Timeline"}
              {currentStep === 4 && "Customize Your Preferences"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Let's set up your personalized GATE preparation plan"}
              {currentStep === 2 && "Select your engineering discipline and exam year"}
              {currentStep === 3 && "Define your study schedule and target dates"}
              {currentStep === 4 && "Tell us about your study preferences and weak areas"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert className="mb-4" variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Welcome */}
            {currentStep === 1 && (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
                <h3 className="text-xl font-semibold mb-4">You're all set to begin!</h3>
                <p className="text-gray-600 mb-6">
                  We'll guide you through a quick setup process to create your personalized 
                  study plan. This will only take a few minutes.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="font-medium text-blue-900">Step 1</div>
                    <div className="text-blue-700">Choose Discipline</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="font-medium text-green-900">Step 2</div>
                    <div className="text-green-700">Set Timeline</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="font-medium text-purple-900">Step 3</div>
                    <div className="text-purple-700">Preferences</div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Discipline Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="discipline">GATE Discipline</Label>
                  <Select value={formData.discipline} onValueChange={(value) => handleInputChange('discipline', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your engineering discipline" />
                    </SelectTrigger>
                    <SelectContent>
                      {disciplines.map((discipline) => (
                        <SelectItem key={discipline} value={discipline}>
                          {discipline}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gate_exam_year">GATE Exam Year</Label>
                  <Select value={formData.gate_exam_year} onValueChange={(value) => handleInputChange('gate_exam_year', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">GATE 2025</SelectItem>
                      <SelectItem value="2026">GATE 2026</SelectItem>
                      <SelectItem value="2027">GATE 2027</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target_score">Target Score (Optional)</Label>
                  <Input
                    id="target_score"
                    type="number"
                    placeholder="Enter your target score (e.g., 65)"
                    value={formData.target_score}
                    onChange={(e) => handleInputChange('target_score', e.target.value)}
                    min="0"
                    max="100"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="previous_attempts"
                    checked={formData.previous_attempts}
                    onCheckedChange={(checked) => handleInputChange('previous_attempts', checked)}
                  />
                  <Label htmlFor="previous_attempts">
                    I have attempted GATE before
                  </Label>
                </div>
              </div>
            )}

            {/* Step 3: Timeline */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="daily_hours">Daily Study Hours</Label>
                  <div className="px-3">
                    <input
                      type="range"
                      id="daily_hours"
                      min="1"
                      max="12"
                      value={formData.daily_hours}
                      onChange={(e) => handleInputChange('daily_hours', parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <span>1 hour</span>
                      <span className="font-medium text-blue-600">{formData.daily_hours} hours</span>
                      <span>12 hours</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Study Schedule Recommendation</h4>
                  <p className="text-blue-700 text-sm">
                    Based on {formData.daily_hours} hours per day, you can cover the entire syllabus 
                    in approximately {Math.ceil(200 / formData.daily_hours)} days with regular practice 
                    and revision sessions.
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Preferences */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-base font-medium">Known Weak Areas (Optional)</Label>
                  <p className="text-sm text-gray-600 mb-4">
                    Select topics you find challenging. We'll prioritize these in your study plan.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {commonWeakAreas.map((area) => (
                      <div key={area} className="flex items-center space-x-2">
                        <Checkbox
                          id={area}
                          checked={formData.weak_areas.includes(area)}
                          onCheckedChange={() => handleWeakAreaToggle(area)}
                        />
                        <Label htmlFor={area} className="text-sm">
                          {area}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">You're Almost Ready!</h4>
                  <p className="text-green-700 text-sm">
                    We'll use this information to create a personalized study plan that adapts 
                    to your progress and helps you achieve your GATE goals.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={loading || !canProceed()}
                >
                  {loading ? 'Setting up...' : 'Complete Setup'}
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Onboarding

