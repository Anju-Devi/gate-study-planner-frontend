import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Clock, BookOpen, Plus } from 'lucide-react'
import '../App.css'

const StudyPlan = () => {
  const [studyPlans, setStudyPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for now
    setStudyPlans([
      {
        plan_id: 1,
        syllabus: { discipline: 'Computer Science' },
        plan_status: 'active',
        start_date: '2024-01-01',
        end_date: '2024-12-31',
        progress: { completion_percentage: 45 }
      }
    ])
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Study Plans</h1>
          <p className="text-gray-600 mt-2">Manage your GATE preparation plans</p>
        </div>

        <div className="mb-6">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create New Study Plan
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studyPlans.map((plan) => (
            <Card key={plan.plan_id}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  {plan.syllabus?.discipline || 'Study Plan'}
                </CardTitle>
                <CardDescription>
                  Status: {plan.plan_status}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    {plan.start_date} to {plan.end_date}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {plan.progress?.completion_percentage || 0}% Complete
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StudyPlan

