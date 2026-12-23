import { Firestore } from "firebase-admin/firestore";

const serverPermissionCollectionID = "serverPermissionConfigurations"

export class ServerPermissionConfiguration
{
	botChannelID?: string
	botTesterRoleID?: string
	botAdminRoleID?: string
	isDevelopmentServer?: boolean
}

type ServerPermissionMap = { [k: string]: ServerPermissionConfiguration }

export async function fetchServerPermissionConfigs(firestoreDB: Firestore): Promise<ServerPermissionMap>
{
	const rawServerPermissions = await firestoreDB.collection(serverPermissionCollectionID).get()
	const mappedServerPermissions = rawServerPermissions.docs.reduce<ServerPermissionMap>((prev, curr) => {
		prev[curr.id] = curr.data() as ServerPermissionConfiguration
		return prev
	}, {})
	
	return mappedServerPermissions
}