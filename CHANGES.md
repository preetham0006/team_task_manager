# Update Summary - Dynamic Task Assignment

## Changes Made

The task assignment feature has been updated to allow users to enter **any name** when assigning tasks, instead of being limited to 3 predefined team members.

### 1. **Backend Changes** (`backend/server.js`)

- **Changed**: `assignedTo` (user ID) → `assignedToName` (user name as string)
- **Sample tasks**: Updated to use assignee names directly
- **Create task endpoint**: Now accepts `assignedToName` parameter (required)
- **Filter endpoint**: Tasks can be filtered by `assignedToName` instead of user ID
- **Update endpoint**: Can update `assignedToName` field

### 2. **Frontend Changes** (`frontend/src/components/TaskForm.js`)

- **Changed**: Dropdown selector → Text input field
- **New field**: "Assign To" is now a text input where users type any name
- **Removed**: No longer fetches predefined users list
- **Validation**: Ensures assignee name is provided before submission

### 3. **TaskList Changes** (`frontend/src/components/TaskList.js`)

- **Display**: Shows assignee name directly from task data
- **Filter**: Updated to filter by assignee names from tasks
- **Dynamic list**: Assignee dropdown now shows all unique assignees from existing tasks

## Usage

1. **Creating a Task**:
   - Enter task title and due date
   - **In the "Assign To" field, type any team member's name**
   - Click "Create Task"

2. **Filtering Tasks**:
   - Use the "Assigned To" dropdown to see all assignees that have tasks
   - Select one to filter tasks assigned to that person

3. **Example Names**:
   - John Doe
   - Jane Smith
   - Bob Johnson
   - Alice Johnson
   - Charlie Brown
   - *(any name the user enters)*

## Benefits

✅ **Flexibility**: Add team members on-the-fly without predefined lists  
✅ **Scalability**: Works with any number of team members  
✅ **Simplicity**: Users just type names instead of selecting from dropdowns  
✅ **Real-time**: Assignee list updates as new tasks are created  

## API Changes

### Create Task
**Before**: 
```json
{ "assignedTo": "1" }
```

**After**:
```json
{ "assignedToName": "John Doe" }
```

### Filter Tasks
**Before**: 
```
GET /api/tasks?assignedTo=1
```

**After**:
```
GET /api/tasks?assignedToName=John%20Doe
```
