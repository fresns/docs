# Client Status

- Endpoint Path: `/status.json` or `/api/fresns/v1/global/status`
- Method: `GET`

> `/status.json` is a fixed file in the root directory of the website, not a routing interface. The API endpoint reads the same file, so both return the same result.

## Return

```json
{
    "name": "Fresns",
    "version": "3.0.0",
    "activate": true,
    "deactivateDescribe": {
        "default": "",
        "en": "",
        "zh-Hans": "",
        "zh-Hant": ""
    },
    "client": {
        "mobile": {
            "ios":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "appStore": ""
            },
            "android":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "googlePlay": "",
                "downloads": {
                    "apk": ""
                }
            }
        },
        "tablet":{
            "ios":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "appStore": ""
            },
            "android":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "googlePlay": "",
                "downloads": {
                    "apk": ""
                }
            }
        },
        "desktop": {
            "macos":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "appStore": "",
                "downloads": {
                    "intel": "",
                    "appleSilicon": ""
                }
            },
            "windows":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "downloads": {
                    "x86": "",
                    "x64": ""
                }
            },
            "linux":{
                "version": "1.0.0",
                "describe": {
                    "default": "",
                    "en": "",
                    "zh-Hans": "",
                    "zh-Hant": ""
                },
                "downloads": {
                    "x86Deb": "",
                    "x86Rpm": "",
                    "x86AppImage": "",
                    "armDeb": "",
                    "armRpm": "",
                    "armAppImage": "",
                    "mipsDeb": ""
                }
            }
        }
    }
}
```
