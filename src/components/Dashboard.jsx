import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  Clock, 
  Target, 
  TrendingUp, 
  BookOpen, 
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowRight
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import '../App.css'

const Dashboard = () => {
  const { user } = useAuth()
  const [todaySchedule, setTodaySchedule] = useState([])
  const [studyPlans, setStudyPlans] = useState([])
  const [stats, setStats] = useState({
    totalHours: 0,
    completionRate: 0,
    currentStreak: 0,
    upcomingDeadlines: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      
      // Fetch today's schedule
      const todayResponse = await fetch('/api/study-plan/today', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      
      if (todayResponse.ok) {
        const todayData = await todayResponse.json()
        setTodaySchedule(todayData.schedule || [])
      }

      // Fetch study plans
      const plansResponse = await fetch('/api/study-plan/list', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      
      if (plansResponse.ok) {
        const plansData = await plansResponse.json()
        setStudyPlans(plansData.study_plans || [])
      }

      // Mock stats for demo
      setStats({
        totalHours: 156,
        completionRate: 78,
        currentStreak: 12,
        upcomingDeadlines: 3
      })

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {getGreeting()}, {user?.full_name || user?.username}!
          </h1>
          <p className="text-gray-600 mt-2">
            Ready to continue your GATE preparation journey?
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Study Hours</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalHours}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.completionRate}%</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Current Streak</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.currentStreak} days</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming Deadlines</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.upcomingDeadlines}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Today's Study Schedule
                    </CardTitle>
                    <CardDescription>
                      {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </CardDescription>
                  </div>
                  <Link to="/study-plan">
                    <Button variant="outline" size="sm">
                      View All
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {todaySchedule.length > 0 ? (
                  <div className="space-y-4">
                    {todaySchedule.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.status === 'completed' ? 'bg-green-500' :
                            item.status === 'in_progress' ? 'bg-yellow-500' :
                            'bg-gray-300'
                          }`} />
                          <div>
                            <p className="font-medium text-gray-900">
                              {item.topic?.topic_name || 'Study Topic'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {item.scheduled_hours} hours scheduled
                            </p>
                          </div>
                        </div>
                        <Badge variant={
                          item.status === 'completed' ? 'default' :
                          item.status === 'in_progress' ? 'secondary' :
                          'outline'
                        }>
                          {item.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No study schedule for today</p>
                    <Link to="/study-plan">
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Study Plan
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Study Plans */}
            <Card>
              <CardHeader>
                <CardTitle>Your Study Plans</CardTitle>
                <CardDescription>Manage your GATE preparation plans</CardDescription>
              </CardHeader>
              <CardContent>
                {studyPlans.length > 0 ? (
                  <div className="space-y-3">
                    {studyPlans.slice(0, 3).map((plan, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-sm">
                            {plan.syllabus?.discipline || 'Study Plan'}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {plan.plan_status}
                          </Badge>
                        </div>
                        <Progress 
                          value={plan.progress?.completion_percentage || 0} 
                          className="h-2"
                        />
                        <p className="text-xs text-gray-600 mt-1">
                          {plan.progress?.completion_percentage || 0}% complete
                        </p>
                      </div>
                    ))}
                    <Link to="/study-plan">
                      <Button variant="outline" size="sm" className="w-full">
                        View All Plans
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-600 mb-3">No study plans yet</p>
                    <Link to="/study-plan">
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Plan
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/study-plan">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Study Plan
                  </Button>
                </Link>
                <Link to="/progress">
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Progress
                  </Button>
                </Link>
                <Link to="/reports">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Motivational Quote */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-lg font-medium mb-2">
                    "Success is the sum of small efforts repeated day in and day out."
                  </p>
                  <p className="text-blue-100">- Robert Collier</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

