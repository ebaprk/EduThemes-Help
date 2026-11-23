// Guide IDs and heading anchors are public URLs used by both apps.
const guide = (id, title, summary, sections, related = []) => ({id, title, summary, sections, related});
const section = (id, title, ...body) => ({id, title, body});

export const collections = [
  {
    id: 'researcher', label: 'Researchers', description: 'Design studies, collect responses, and turn evidence into findings.',
    groups: [
      { title: 'Set up a study', guides: [
        guide('study-library', 'Use the study library', 'Create or import a study, find saved work, and manage account access.', [
          section('sign-in', 'Sign in or recover access',
            ['Open the researcher app and sign in. If you are new, choose **Create an account**. If the app asks you to confirm your email, complete that step before signing in.', 'Use **Forgot password?** with your researcher email address, then follow the link in the email. If you were invited to a study, sign in with the exact address the owner invited.']),
          section('choose-a-workflow', 'Choose how to start', 'Choose **Create study** to collect responses through a participant link. Choose **Import file** when you already have written responses in a spreadsheet. Imported studies have no live participant link.'),
          section('find-and-resume', 'Find and resume work', 'On **Studies**, search for a title or choose a status filter. Switch between list and grid views or change the sort order. Open a study to see its next action. If there is an active import, resume it from the library or import workspace. Choose **More** inside a study to find sections such as Team coding, Participant results, and Team & settings.')
        ], ['create-study', 'import-responses', 'team-access']),
        guide('create-study', 'Create a study', 'Set up a study from scratch or use a template, then preview and save your draft.', [
          section('design', 'Study design and templates',
            ['From **Studies**, choose **Create study**. Add a concise **Study title** and a **Research question**. The research question guides your analysis and can differ from the prompts participants answer.', 'Use **Participant introduction** for what people need to know before taking part. Use **Analysis context** for terms, scope, or background that will help with theme suggestions.', 'To reuse a design, open **Start from a study template** and apply a starter or import an EduThemes template JSON file. Applying a template replaces the current design and questions. Review the copied fields and configure consent and recruitment for this study.']),
          section('questions', 'Questions and follow-up activities',
            ['Open **Questions**. Write a prompt in **Question 1** and add more questions as needed. Each prompt should ask for one thing in language your participants understand.', 'For an anonymous study with multiple activities, add follow-ups and review when each opens, when it is due, and whether it is required. The first activity opens immediately. Canvas participation supports one activity.']),
          section('participation', 'Participation and consent',
            ['Open **Participation**. Choose **Anonymous responses** or **Identified through Canvas**. Canvas requires participants to enter through the course connection and share the displayed Canvas details.', 'Paste the approved consent text. Add a study contact and describe compensation or course credit where applicable. Use the language approved for this study.']),
          section('recruitment', 'Configure recruitment', 'Open **Recruitment** only if you want a screening and invitation step. Describe eligibility, timing, and what happens to screening answers. Configure prompts and any rules that control which follow-up questions appear. See the recruitment guide for testing and reviewing applicants.'),
          section('preview-and-save', 'Preview and save', 'Use **Participant preview** to check the study from a participant’s perspective. Choose **Save draft & review** to save it to Studies. New study forms start blank when reopened, so save before leaving if you want to keep your work. Publishing is a separate action.')
        ], ['publish-and-version', 'screen-and-recruit', 'canvas-participation']),
        guide('publish-and-version', 'Publish, close, and version a study', 'Review readiness, share the participant link, and preserve earlier versions.', [
          section('publish', 'Publish and share', ['Open the draft’s **Overview**. Follow its readiness checklist and use **Participant preview** to verify consent, mode, and questions.', 'As the owner, publish from the study when it is ready. Open **Responses** to copy the participant link or see the study code. For Canvas studies, provide the course launch instructions with the link or code.']),
          section('close-and-reopen', 'Pause or close collection', 'In **More → Team & settings**, use **Close collection** to stop new submissions. After closing, choose **Reopen collection** to use the same version, or **Prepare next version** to revise the design. Review the effect on the public link before sharing it again.'),
          section('version-history', 'Work with multiple versions', 'Use the **Study version** selector to view the draft, current published version, or earlier versions. The participant link opens the current published version when available. Each published version keeps its own consent, prompts, responses, and saved analyses. Select the intended version before counting or exporting results.')
        ], ['create-study', 'collect-responses']),
        guide('canvas-participation', 'Set up Canvas participation', 'Use Canvas identification for a single activity when your institution has configured the connection.', [
          section('configure', 'Check the course connection', 'Confirm with your course or institution administrator that the EduThemes Canvas tool is available. Test the launch from the course before recruiting. Signing into the researcher workspace does not establish a participant’s course connection.'),
          section('launch', 'Configure and test the study', ['In **Study setup → Participation**, choose **Identified through Canvas**. Keep the study to one activity and review consent and course credit details.', 'Publish the study when ready. Test opening EduThemes from the Canvas course, entering the study code if prompted, and checking which details the participant is asked to share.'])
        ], ['create-study', 'publish-and-version']),
        guide('team-access', 'Invite collaborators and manage access', 'Give collaborators an appropriate role and review who can open a study.', [
          section('invite', 'Invite and accept', ['Open **More → Team & settings**. As owner, enter the collaborator’s email, choose a role, and create the invitation. Use **Copy invitation** to share the link.', 'The collaborator signs in with the invited email address and accepts the invitation in EduThemes. An invitation can also appear in their workspace.']),
          section('roles', 'Choose a role', 'The owner manages access and publication. A **Researcher** can edit drafts and work on coding. A **Reviewer** can view responses and download findings. Owners can change roles or remove collaborators from the team list.'),
          section('rounds', 'Assign independent coding separately', 'Team access makes the study available to a collaborator. To give them an independent coding assignment, create a round in **Team coding** and select them there.')
        ], ['team-coding', 'study-library'])
      ]},
      { title: 'Recruit and collect', guides: [
        guide('screen-and-recruit', 'Screen and recruit participants', 'Configure eligibility, review screening responses, and invite participants privately.', [
          section('set-up-screening', 'Set up a screener', ['In **Study setup → Recruitment**, enable screening and add the eligibility description, time estimate, and screening notice. Explain what applicants should expect and avoid asking for information the study does not need.', 'Add screening questions and any conditional rules. Preview the paths as someone who sees different questions based on their earlier answers. Save and publish the intended version.']),
          section('review-applicants', 'Review and make decisions', ['Open **Participants → Applications**. Open a submission to read screening answers, then record the appropriate decision. Screening is separate from enrollment and study responses.', 'If invited, a participant can reopen their private return link to see their invitation and continue to consent. Use the study’s approved contact process for any direct outreach.']),
          section('track-progress', 'Track enrollment and completion', 'Use the recruitment and participant views to distinguish applicants from people who enrolled or completed their activities. Check the study version when an applicant’s status refers to an older version.')
        ], ['participant-operations', 'create-study']),
        guide('participant-operations', 'Track participants and activities', 'Monitor recruitment, activities, and compensation handoffs from the Participants section.', [
          section('participant-list', 'Use the Participants section', 'Open **Participants → Enrollments**. The list spans published versions, so check the version on each record. Review activity completion and participant references. Use the tracking fields to record recruitment targets and coordination notes as appropriate to your study.'),
          section('follow-ups', 'Understand activity availability', 'Opening and due dates come from the activity plan. Required activities count toward completion. A private return link connects the participant’s activities. Share the participant-facing guide if someone needs help returning.'),
          section('compensation', 'Record compensation progress', 'Use the available compensation statuses to track a handoff or confirm that compensation occurred outside EduThemes. Follow the approved process for payment or course credit. A saved tracking status does not send a payment or award credit.')
        ], ['screen-and-recruit', 'collect-responses', 'participant/return-to-study']),
        guide('collect-responses', 'View and export responses', 'Find submitted answers by question and download the right study version.', [
          section('view-responses', 'Find submitted answers', ['Open the study, choose a published version, and go to **Responses**. Use **Refresh responses** if you expect recent submissions.', 'Expand **View responses** under a question to read its answers. An open study can have no submissions yet. If collection is closed, prior submissions remain available for that version.']),
          section('download', 'Download responses and consent', 'Use **Download responses & consent** for a collected study, or **Download responses** for an imported study. Store exports according to your study’s data rules. Where Canvas was used, response records can include participant details.'),
          section('analyze', 'Start analysis of a question', 'Open **Analysis** and select a question with responses. Work one question and version at a time. Use a new run when you want to include new responses while preserving an earlier run.')
        ], ['analysis-runs', 'publish-and-version'])
      ]},
      { title: 'Code and analyze', guides: [
        guide('import-responses', 'Import written responses', 'Bring in an Excel or CSV file and prepare it for qualitative coding.', [
          section('prepare', 'Prepare your file', 'Use a CSV or Excel file up to 20 MB. Keep written responses in a consistent column with a clear header and a response per row. Remove information you do not need for analysis. Use the example file in the import screen to check the expected format.'),
          section('import', 'Set up the import', ['From **Studies**, choose **Import file**. Fill in the research question and context, then select the response file and an available analysis model.', 'Choose **Import & continue**. Check the response count and examples before coding. If something looks wrong, check the file structure and content. Keep a copy of the original file.']),
          section('save', 'Save the analysis to Studies', 'New imports save as private studies. Find the study by name in **Studies** to resume it. If you are working in an older import session, use **Save to Studies** when offered. To work with another coder, invite the collaborator from the saved study.')
        ], ['code-responses', 'team-access']),
        guide('analysis-runs', 'Start and resume analysis runs', 'Analyze the answers to one question and keep separate runs for different batches.', [
          section('start', 'Start or resume coding', ['Open **Analysis** in the study and check the selected version. Choose **Start coding** for a question with responses, or resume the coding or review already in progress.', 'Check the question and version shown at the top of the analysis page. Finish saving before leaving. If a save fails, use the available download option and retry before closing the tab.']),
          section('runs', 'Work with later responses', 'Check the response count against prior findings. If new responses have arrived, start another run when offered. Use **Findings** to reopen saved runs for that version. Record what each run included before comparing results.')
        ], ['code-responses', 'review-classifications', 'read-findings']),
        guide('code-responses', 'Define themes and code examples', 'Build a codebook and show the model how to apply your themes.', [
          section('codebook', 'Define your themes', ['Add themes with names and definitions that explain what belongs in each. Include boundaries or examples in the definition where themes overlap.', 'Use the codebook controls to reuse or download definitions when needed. Review an imported codebook against this research question before coding.']),
          section('examples', 'Code example responses', ['Read the original response and select the applicable themes. A response can carry multiple themes when the text supports each choice.', 'Choose examples that clarify common patterns and borderline cases. Review your example choices before running classification on the larger response set.']),
          section('suggestions', 'Review AI suggestions', 'When using suggested themes or assignments, compare them with the research question and the original text. Edit, accept, or leave them out based on the evidence. Then proceed to classification and review.')
        ], ['review-classifications', 'team-coding']),
        guide('review-classifications', 'Review classifications', 'Check suggested assignments against the original responses before opening Findings.', [
          section('decide', 'Review by theme', ['Open a theme and read its assigned responses. Keep assignments supported by the response. Adjust or reject those that do not fit, and examine unclassified responses for omissions.', 'Review the source wording, especially where a response could fit multiple themes. Check remaining items and the review totals before continuing.']),
          section('finish', 'Continue to Findings', 'Use the continue action when review is ready. Confirm that the Findings totals and evidence reflect your decisions. If you update a saved run’s review later, record a rationale when appropriate and save the revision.')
        ], ['code-responses', 'read-findings']),
        guide('team-coding', 'Run independent team coding', 'Assign a shared sample, compare original choices, and reconcile disagreements.', [
          section('assign', 'Create a coding round', ['Invite the coders to the study first. Open **Team coding** on the intended published version or saved file study. As owner, create a round, choose the question and samples, select at least two coders, and confirm the codebook.', 'The round uses a fixed set of responses and theme definitions. Check the selected material before assigning the round.']),
          section('code', 'Code independently', 'Each coder opens their assignment, reads the frozen definitions, makes choices for each response, saves a draft when needed, and submits their independent coding. Other coders’ choices are hidden until comparison opens.'),
          section('compare', 'Compare and adjudicate', ['When the round is ready, open comparison and read the agreement report alongside the original choices. Look at how the measure was calculated and which responses were compared.', 'Resolve disagreements with your team. Record the final choices and reasons, then finalize the round. Preserve the distinction between agreement before reconciliation and adjudicated results.'])
        ], ['team-access', 'read-findings', 'research-reports'])
      ]},
      { title: 'Report and share', guides: [
        guide('read-findings', 'Read findings and export evidence', 'Inspect theme counts, verify original responses, and download your analysis.', [
          section('open', 'Open the right findings', 'From the study’s **Findings**, choose a question and run on the intended version. From an active file analysis, continue from **Review classifications** to **Findings**.'),
          section('verify', 'Check totals and source evidence', 'Compare the summary and chart with the coded response evidence. Expand themes to read original responses before choosing quotes. One response may appear under several themes, so assignment totals can exceed the number of responses. Verify the basis of any percentage before reporting it.'),
          section('export', 'Export from the findings view', 'Use **Download** to choose coded responses (CSV), full analysis (JSON), or an available summary (TXT). For a reviewed study run, use **Download research brief** to capture the review and reporting details. Check the version, question, and run in the exported material.')
        ], ['review-classifications', 'research-reports', 'share-participant-results']),
        guide('research-reports', 'Prepare a research brief or paper draft', 'Document your methods and review generated prose against saved evidence.', [
          section('brief', 'Prepare the research brief', 'Open a saved findings run and its report preparation controls, or use the research brief in a file analysis. Describe your sampling, consent, methods, coding decisions, and limits based on what the team actually did. Save or download the brief.'),
          section('generate', 'Generate and edit a paper draft', ['Where **Write a research paper with NaviGator** is available, review the evidence and fill in the manuscript settings and source notes. Choose **Generate paper draft with NaviGator** when the generation checklist is satisfied.', 'Check claims, quotes, methods, citations, and numbers against the findings and your sources. Use **Edit paper draft** to revise the Markdown. Download a copy before leaving and use the print controls if you need a PDF.'])
        ], ['read-findings', 'share-participant-results']),
        guide('share-participant-results', 'Release a summary to participants', 'Write a readable summary based on reviewed findings and control its release.', [
          section('prepare', 'Prepare a summary for one version', ['Select the published study version and open **More → Participant results**. Choose the reviewed findings that support your summary, and describe what was found in plain language.', 'Review any identifying details and avoid exposing raw or identifiable responses. Fill in the required sections and preview the participant view.']),
          section('release', 'Save, release, or withdraw', ['Save the summary as a draft while editing. The study owner can release it when ready. Participants read the release with their private results or study return link.', 'If you need to remove a release from the portal, use **Withdraw**. The study retains release history, and copies downloaded before withdrawal may still exist.'])
        ], ['read-findings', 'participant/view-results'])
      ]}
    ]
  },
  {
    id: 'participant', label: 'Participants', description: 'Join a study, finish activities, and read results your study team shares.',
    groups: [
      { title: 'Join a study', guides: [
        guide('join-a-study', 'Find and join a study', 'Open the link or enter the study code shared by the study team.', [
          section('find', 'Find the study', ['Open the link the study team gave you. If you received a code, open **Join a study**, enter the 12-character code, and choose **Find study**.', 'Check the study title and read the overview before continuing. If the study uses eligibility screening, follow the instructions for screening first. If it uses Canvas, launch EduThemes as directed from the course.']),
          section('unavailable', 'If the study will not open', 'Check that all 12 characters were copied and that you are using the link for this study. If the study is still unavailable, the team may have closed collection or asked you to use a private invitation. Ask the study team to confirm access.')
        ], ['consent-and-privacy', 'complete-screening', 'use-canvas']),
        guide('consent-and-privacy', 'Review consent and study information', 'Understand what will happen and decide whether you want to participate.', [
          section('consent', 'Read the consent before agreeing', ['Read the study overview, then continue to the consent step. Read the consent text, including how the team says it will handle your answers. Choose **Agree and continue** only if you want to participate.', 'If you have a question, open **Study information**. The panel shows version details and, when supplied, the study contact, compensation, or course credit information. You may leave before agreeing.']),
          section('privacy', 'Check what you share', 'Follow the privacy instructions for this study. A Canvas study can ask you to confirm sharing course identity details. A multi-activity study can use a private key to link your progress. Keep private links to yourself.'),
          section('receipt', 'Keep your consent receipt', 'After submission, choose **Download study receipt** when it is offered. Keep the receipt with your study records. It may contain the study version and your reference.')
        ], ['answer-and-submit', 'return-to-study', 'use-canvas']),
        guide('use-canvas', 'Participate through Canvas', 'Use the course connection and check the information the study asks you to share.', [
          section('connect', 'Open EduThemes from the course', ['In Canvas, open the EduThemes tool or course link provided by your instructor. Return to the study after the portal shows a Canvas connection. Enter the study code if prompted.', 'Check the Canvas details shown on the connection screen. If you are in the wrong account or course, disconnect and relaunch from the correct course.']),
          section('confirm', 'Confirm sharing and continue', 'When prompted, review the displayed details before agreeing to share them. Follow the study’s consent instructions. Ask the instructor or study contact for help if the connection does not appear or if you need to verify course credit.')
        ], ['join-a-study', 'consent-and-privacy']),
        guide('complete-screening', 'Complete eligibility screening', 'Send screening answers and check your private status page for an invitation.', [
          section('screen', 'Review and submit screening', ['Read who can take part, the time and location, and the screening notice. Continue only when you are comfortable providing the requested screening information.', 'Answer the questions shown, check them on **Review your screening**, and submit. Some questions may depend on earlier answers.']),
          section('check-status', 'Return to check your status', ['Keep the private return link. Open it again or paste it in **My studies** or **Open private link** to check your status.', 'If the team invites you and the study is available, continue from the status page to review study consent and join. Screening alone does not enroll you. Contact the study team if the status says the study has a newer version or you have questions about the decision.'])
        ], ['return-to-study', 'consent-and-privacy'])
      ]},
      { title: 'Answer and return', guides: [
        guide('answer-and-submit', 'Answer, review, and submit', 'Move through the questions, check your answers, and confirm submission.', [
          section('answer', 'Answer one question at a time', 'Type your answer and choose **Next** or **Review answers**. Go back to earlier questions when needed. Each question needs an answer before you can submit. Follow the study instructions about what to include.'),
          section('review', 'Review and submit', ['On **Review your answers**, use the edit controls to make corrections. When ready, choose **Submit responses** or the activity’s submit button and wait for confirmation.', 'If submission fails, keep the tab open, read the error, and retry from the same page. Once you see the confirmation, download your consent receipt or private results link if offered.']),
          section('drafts', 'Resume a draft', 'Single-activity drafts can be available in the same tab. For a multi-activity study, use your private return link and open the activity to check saved progress. If the portal warns that a draft could not save, keep the tab open and follow the recovery instructions before leaving.')
        ], ['return-to-study', 'complete-follow-ups', 'view-results']),
        guide('return-to-study', 'Use My studies and private links', 'Return to study progress from the same browser or another device.', [
          section('open', 'Open your study again', ['Open **My studies** and choose a saved study. You can also paste the full private return link or 64-character study key in the return form and choose **Open study**.', 'Use **Open private link** in the toolbar if you have a private study or results link. A public study code opens the study entry page and does not recover your own progress.']),
          section('keep-private', 'Keep a private copy', 'Use the download or copy options when shown. If you choose to remember a link, it is saved in that browser. Anyone with the private return link can access your progress and answers, so store it securely and avoid remembering it on a shared device.'),
          section('lost-link', 'If a link is missing', 'Check the device where you saved or downloaded the link. **Forget link** removes the shortcut from the browser. It does not erase your submitted participation. If you cannot find the link, ask the study team what options are available.')
        ], ['complete-follow-ups', 'complete-screening', 'view-results']),
        guide('complete-follow-ups', 'Complete follow-up activities', 'Check which activities are open, return to saved drafts, and track what is required.', [
          section('activity-list', 'Find the next activity', 'Open the study with your private return link. Check which activities are required, which are complete, and when later ones open or are due. Start or resume an available activity from the list.'),
          section('save-and-return', 'Save progress and return', ['Review the activity’s consent step when prompted. Answer the questions and wait for saved progress before leaving. Use the save and return control when available.', 'If a newer saved draft exists, read the recovery notice. When offered, download the older copy before continuing with the newer draft. Check your answers before submitting.']),
          section('completion', 'Check completion', 'After submitting an activity, return to the study progress list. Completed required activities count toward your study progress. Refer to **Study information** or the study contact for questions about deadlines or compensation.')
        ], ['return-to-study', 'answer-and-submit'])
      ]},
      { title: 'Read results', guides: [
        guide('view-results', 'View and download study results', 'Use your private link to read summaries released by your study team.', [
          section('open', 'Open private results', ['Open the private results link from your confirmation page or use **Results from your study** in My studies. From **Study results**, paste your results or study return link and choose **View results**.', 'Keep your private link handy. A public study code cannot open your private results view.']),
          section('updates', 'Check for a summary or updates', 'If a summary has been shared, read it in the portal or choose **Download summary**. Use **Check for updates** to see the latest release. If nothing has been shared, you can return later with your private link. Study teams decide whether and when they release results.')
        ], ['return-to-study', 'answer-and-submit'])
      ]}
    ]
  }
];
