import { destroy, post } from "@/lib/helpers/requests";
import { useUserConfig } from "@/lib/hooks/useUserConfig";
import { useUserSessions } from "@/lib/hooks/useUserSessions";
import { ChainIdentifier, RezervoClass } from "@/types/chain";
import { ClassConfig } from "@/types/config";

function classToOneTimeConfig(_class: RezervoClass): ClassConfig {
    const dateStr = _class.startTime.toISODate();
    if (!dateStr) {
        throw new Error("Invalid date");
    }
    return {
        activityId: _class.activity.id.toString(),
        locationId: _class.location.id,
        weekday: (_class.startTime.weekday + 6) % 7, // Luxon weekday 1-7 to 0-6
        startTime: {
            hour: _class.startTime.hour,
            minute: _class.startTime.minute,
        },
        displayName: _class.activity.name,
        specificDate: dateStr,
    };
}

export function useOneTimeBooking(chain: ChainIdentifier) {
    const { mutateUserConfig } = useUserConfig(chain);
    const { mutateUserSessions } = useUserSessions();

    async function addOneTimeBooking(token: string, _class: RezervoClass) {
        const config = classToOneTimeConfig(_class);
        await post(`${chain}/one-time-booking`, {
            body: JSON.stringify(config, null, 2),
            mode: "client",
            accessToken: token,
        });
        await mutateUserConfig();
        await mutateUserSessions();
    }

    async function removeOneTimeBooking(token: string, _class: RezervoClass) {
        const config = classToOneTimeConfig(_class);
        await destroy(`${chain}/one-time-booking`, {
            body: JSON.stringify(config, null, 2),
            mode: "client",
            accessToken: token,
        });
        await mutateUserConfig();
        await mutateUserSessions();
    }

    return {
        addOneTimeBooking,
        removeOneTimeBooking,
    };
}
