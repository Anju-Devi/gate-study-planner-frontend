import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react'
import '../App.css'

const Reports = () => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)

  const mockReports = [
    {
      id: 1,
      title: 'Weekly Progress Report',
      description: 'Detailed analysis of your study progress this week',
      type: 'weekly',
      generated_at: '2024-01-15'
    },
    {
      id: 2,
      title: 'Subject-wise Performance',
      description: 'Performance breakdown across all subjects',
      type: 'subject',
      generated_at: '2024-01-10'
    },
    {
      id: 3,
      title: 'Study Plan Analysis',
      description: 'Comprehensive analysis of your current study plan',
      type: 'plan',
      generated_at: '2024-01-05'
    }
  ]

  useEffect(() => {
    setReports(mockReports)
  }, [])

  const generateReport = (type) => {
    console.log(`Generating ${type} report...`)
    // Implementation would call the backend API
  }

  const downloadReport = (reportId) => {
    console.log(`Downloading report ${reportId}...`)
    // Implementation would download the report
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">Generate and download detailed study reports</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => generateReport('weekly')}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Weekly Report
              </CardTitle>
              <CardDescription>
                Generate a comprehensive weekly progress report
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => generateReport('subject')}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                Subject Analysis
              </CardTitle>
              <CardDescription>
                Detailed performance analysis by subject
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => generateReport('plan')}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-purple-600" />
                Study Plan Report
              </CardTitle>
              <CardDescription>
                Complete study plan analysis and recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
            <CardDescription>Your previously generated reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">{report.title}</p>
                      <p className="text-sm text-gray-600">{report.description}</p>
                      <p className="text-xs text-gray-500">Generated on {report.generated_at}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => downloadReport(report.id)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Reports

