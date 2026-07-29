import React, { lazy } from 'react';
import Loadable from '../helpers/Loadable';
// project layouts

import ProtectUserRoute from '../permissions/ProtectUserRoute';

// render - pages
import Landing from '../pages/Landing';

const User = Loadable(
  lazy(() => import('../pages/User'))
)
const Group = Loadable(
  lazy(() => import('../pages/Group'))
)
const Role = Loadable(
  lazy(() => import('../pages/Role'))
)
const Tenant = Loadable(
  lazy(() => import('../pages/Tenant'))
)
const Site = Loadable(
  lazy(() => import('../pages/Site'))
)
const Location = Loadable(
  lazy(() => import('../pages/Location'))
)
const LocationChild = Loadable(
  lazy(() => import('../pages/LocationChild'))
)
const AssetCategories = Loadable(
  lazy(() => import('../pages/AssetCategory'))
)
const Asset = Loadable(
  lazy(() => import('../pages/Asset'))
)
const AssetDepartment = Loadable(
  lazy(() => import('../pages/AssetDepartment'))
)
const AssetChild = Loadable(
  lazy(() => import('../pages/AssetChild'))
)
const Department = Loadable(
  lazy(() => import('../pages/Department'))
)
const TaskTemplate = Loadable(
  lazy(() => import('../pages/Task'))
)
const TaskChildGroup = Loadable(
  lazy(() => import('../pages/TaskChild'))
)
const TaskTemplateGroup = Loadable(
  lazy(() => import('../pages/TaskGroup'))
)
const WorkOrder = Loadable(
  lazy(() => import('../pages/WorkOrder'))
)
const WorkOrderPage = Loadable(
  lazy(() => import('../pages/WorkOrderPage'))
)
const WorkOrderAssignment = Loadable(
  lazy(() => import('../pages/WorkOrderAssignment'))
)
const AssetMeter = Loadable(
  lazy(() => import('../pages/AssetMeter'))
)
const CauseCode = Loadable(
  lazy(() => import('../pages/CauseCode'))
)
const FailureClass = Loadable(
  lazy(() => import('../pages/FailureClass'))
)
const ProblemCode = Loadable(
  lazy(() => import('../pages/ProblemCode'))
)
const RemedyCode = Loadable(
  lazy(() => import('../pages/RemedyCode'))
)
const PmSchedule = Loadable(
  lazy(() => import('../pages/PmSchedule'))
)
const WorkorderType = Loadable(
  lazy(() => import('../pages/WorkOrderType'))
)
const UpdateMeters = Loadable(
  lazy(() => import('../pages/UpdateMeters'))
)
const MainPage = Loadable(
  lazy(() => import('../pages/MainPage'))
)

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  children: [
    {
      path: '',
      element: <ProtectUserRoute />,
      children: [
        {
          path: '',
          element: <Landing />,
        },
        {
          path: '/users',
          element: <User />,
        },
        {
          path: '/groups',
          element: <Group />
        },
        {
          path: '/roles',
          element: <Role />,
        },
        {
          path: '/tenants',
          element: <Tenant />,
        },
        {
          path: '/sites',
          element: <Site />,
        },
        {
          path: '/locations',
          element: <Location />,
        },
        {
          path: '/locations/:siteId',
          element: <LocationChild />,
        },
        {
          path: '/departments',
          element: <Department />,
        },
        {
          path: '/assetCats',
          element: <AssetCategories />,
        },
        {
          path: '/assets',
          element: <Asset />,
        },
        {
          path: 'assetsDepartment',
          element: <AssetDepartment />,
        },
        {
          path: '/assetMeter/:assetId',
          element: <AssetMeter />,
        },
        {
          path: '/assets/:catId',
          element: <AssetChild />,
        },
        {
          path: '/taskGroups',
          element: <TaskTemplateGroup />,
        },
        {
          path: '/tasks/:groupId',
          element: <TaskChildGroup />,
        },
        {
          path: '/tasks',
          element: <TaskTemplate />,
        },
        {
          path: '/workOrders',
          element: <WorkOrder />,
        },
        {
          path: '/workOrders/:id/:assignmentId?',
          element: <WorkOrderPage />,
        },
        {
          path: '/pmSchedules',
          element: <PmSchedule />,
        },
        {
          path: '/workOrderAssignments',
          element: <WorkOrderAssignment />,
        },
        {
          path: '/failureClasses',
          element: <FailureClass />,
        },
        {
          path: '/problemCodes/:classId',
          element: <ProblemCode />,
        },
        {
          path: '/causeCodes/:problemCodeId',
          element: <CauseCode />,
        },
        {
          path: '/remedyCodes/:causeCodeId',
          element: <RemedyCode />,
        },
        {
          path: '/workOrderTypes',
          element: <WorkorderType />,
        },
        {
          path: '/updateMeters',
          element: <UpdateMeters />,
        },
        {
          path: '/main',
          element: <MainPage />,
        },
      ],
    },
  ],
};

export default MainRoutes;
