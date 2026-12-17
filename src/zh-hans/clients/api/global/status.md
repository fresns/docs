# 客户端状态

- 接口地址：`/status.json` 或 `/api/fresns/v1/global/status`
- 请求方式：`GET`

> `/status.json` 是网站根目录下的固定文件，不是路由接口；API 接口读取的也是这个文件，两者返回结果一致。

## 返回结果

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
